"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeft, CircleCheck, Info, TriangleAlert } from "lucide-react";

import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import {
  getCreateQuestionRoute,
  getSkillBankRoute,
  getSkillHubRoute,
  PLAY_LEARN_ROUTE,
  PLAY_LEARN_SKILL_META,
} from "@/constant/play-and-learn.constant";
import { useUnsavedChangesWarning } from "@/hooks/use-unsaved-changes-warning";
import type { ServiceClientError } from "@/service/base/service_client";
import { createQuestion, updateQuestion } from "@/service/play-and-learn/play-and-learn.service";
import type {
  PlayLearnSkill,
  QuestionDetails,
  QuestionFile,
  QuestionStatus,
} from "@/types/play-and-learn/question-bank.type";

import { findQuestionForm, QUESTION_FORMS } from "../../_forms";
import { QuestionFormContext, type QuestionFormState } from "../../_hooks/use-question-form";
import type { MilestonePlace } from "../../_utils/milestone-lookup.util";
import { describeProblem, toFormContent, toSavedContent } from "../../_utils/question-payload.util";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import { PillButton } from "../shared/pill-button";
import EditorCard from "./editor-card";
import FeedbackCard, { type FeedbackValues } from "./feedback-card";
import FormBlock from "./form-block";
import QuestionTypeTabs from "./question-type-tabs";

type EditedValues = Pick<QuestionDetails, "content" | "correctFeedback" | "incorrectFeedback" | "files">;

/** Editing a row of a CSV file, which is not in the question bank yet. */
export interface BulkRowEditing {
  typeId: string;
  values: EditedValues;
  strip: ReactNode;
  /** Returns what must be fixed first, or nothing when the row was changed. */
  onSave: (values: EditedValues) => Promise<string[]>;
  onClose: () => void;
}

interface QuestionEditorProps {
  place: MilestonePlace;
  skill: PlayLearnSkill;
  /** Left out for a new question. */
  question?: QuestionDetails;
  initialTypeId?: string;
  bulkRow?: BulkRowEditing;
}

const EMPTY_FEEDBACK: FeedbackValues = { correctFeedback: "", incorrectFeedback: "" };

const readProblems = (error: unknown): string[] => {
  const message = (error as ServiceClientError).response?.data.message;

  if (Array.isArray(message)) return message;
  return [error instanceof Error ? error.message : "The question could not be saved."];
};

const QuestionEditor = ({ place, skill, question, initialTypeId, bulkRow }: QuestionEditorProps) => {
  const router = useRouter();
  const milestoneId = place.milestone.id;
  const meta = PLAY_LEARN_SKILL_META[skill];
  const bankRoute = getSkillBankRoute(milestoneId, skill);

  const saved = question ?? bulkRow?.values;

  const [form, setForm] = useState(() =>
    findQuestionForm(skill, question?.type ?? bulkRow?.typeId ?? initialTypeId ?? null),
  );
  const [content, setContent] = useState(() => (saved ? toFormContent(form, saved.content) : form.initial));
  const [feedback, setFeedback] = useState<FeedbackValues>(() =>
    saved
      ? { correctFeedback: saved.correctFeedback, incorrectFeedback: saved.incorrectFeedback }
      : EMPTY_FEEDBACK,
  );
  const [files, setFiles] = useState<Record<string, QuestionFile>>(() =>
    Object.fromEntries((saved?.files ?? []).map((file) => [file.fileId, file])),
  );
  const [uploads, setUploads] = useState(0);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [problems, setProblems] = useState<string[]>([]);

  const warning = useUnsavedChangesWarning(isDirty);
  const isBusy = isSaving || uploads > 0;

  const formState: QuestionFormState = {
    content,
    files,
    setField: (name, change) => {
      setIsDirty(true);
      setContent((current) => {
        const next = { ...current, [name]: change(current[name] as never) };

        return form.sync ? form.sync(current, next) : next;
      });
    },
    addFile: (file) => setFiles((current) => ({ ...current, [file.fileId]: file })),
    trackUpload: (upload) => {
      setUploads((count) => count + 1);
      void upload.finally(() => setUploads((count) => count - 1));
    },
  };

  const changeType = (typeId: string) =>
    warning.requestAction(() => {
      const next = findQuestionForm(skill, typeId);

      setForm(next);
      setContent(next.initial);
      setFeedback(EMPTY_FEEDBACK);
      setProblems([]);
      setIsDirty(false);
      router.replace(getCreateQuestionRoute(milestoneId, skill, next.id), { scroll: false });
    });

  const saveRow = async (row: BulkRowEditing) => {
    setIsSaving(true);
    setProblems([]);
    try {
      setProblems(
        await row.onSave({ content: toSavedContent(form, content), ...feedback, files: Object.values(files) }),
      );
    } catch (error) {
      setProblems(readProblems(error));
    }
    setIsSaving(false);
  };

  const save = async (status: QuestionStatus) => {
    const payload = { content: toSavedContent(form, content), ...feedback, status };

    setIsSaving(true);
    setProblems([]);
    try {
      const result = question
        ? await updateQuestion(question.id, payload)
        : await createQuestion(milestoneId, skill, { type: form.id, ...payload });

      setIsDirty(false);
      toast.success(
        status === "draft"
          ? `${form.label} saved as draft`
          : result.trail.passMarkConfirmed
            ? `${form.label} question saved`
            : `${form.label} question saved. Confirm the pass mark before publishing.`,
      );
      router.push(bankRoute);
    } catch (error) {
      setProblems(readProblems(error).map((message) => describeProblem(form, message)));
      setIsSaving(false);
    }
  };

  const sideBlocks = form.side?.blocks.map((block, index) => <FormBlock key={index} block={block} />);
  const mainBlocks = form.main.blocks.map((block, index) => <FormBlock key={index} block={block} />);
  const mainCard = (
    <EditorCard
      title={form.main.title}
      subtitle={form.main.subtitle}
      badges={form.main.badge && [form.main.badge]}
    >
      {mainBlocks}
    </EditorCard>
  );
  const feedbackCard = (
    <FeedbackCard
      values={feedback}
      oral={skill === "speaking"}
      onChange={(patch) => {
        setIsDirty(true);
        setFeedback((current) => ({ ...current, ...patch }));
      }}
    />
  );

  return (
    <QuestionFormContext.Provider value={formState}>
      <div className="space-y-5">
        <BreadcrumbTrail
          items={[
            { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
            { label: "Skill Editor Hub", href: getSkillHubRoute(milestoneId) },
            { label: `${meta.bankLabel} Question Bank`, href: bankRoute },
            { label: bulkRow ? "Bulk Upload Preview" : question ? "Edit Question" : "Create Questions" },
          ]}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          {bulkRow ? (
            <PillButton tone="light" size="sm" disabled={isBusy} onClick={() => warning.requestAction(bulkRow.onClose)}>
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Preview
            </PillButton>
          ) : (
            <BackPill href={bankRoute} label={`Back to ${meta.bankLabel} QB`} />
          )}
          <ContextBadges place={place} />
        </div>

        {bulkRow?.strip}

        <div>
          <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-[#1A1C1C] md:text-3xl">
            {saved ? "Edit Question" : "Create Questions"}
            <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#2B6C00] bg-[#ADF683] px-4 text-xs font-bold text-[#1E4F00]">
              <form.icon className="h-4 w-4" />
              {form.label}
            </span>
          </h1>
          <p className="mt-1 max-w-xl text-sm text-[#41493B]">{form.description}</p>
        </div>

        {question?.isPublished && (
          <p className="flex items-center gap-2 rounded-2xl border border-[#FFB870] bg-[#FFE7D2] px-4 py-3 text-xs font-bold text-[#6B3D00]">
            <Info className="h-4 w-4 shrink-0" />
            Learners already have this question. Changes to its content reach them as soon as you save.
          </p>
        )}

        <QuestionTypeTabs
          forms={QUESTION_FORMS[skill]}
          activeId={form.id}
          locked={saved !== undefined || isBusy}
          onChange={changeType}
        />

        <div key={form.id}>
          {form.joined ? (
            <div className="space-y-5">
              <EditorCard {...form.joined}>
                <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <div className="space-y-4">{sideBlocks}</div>
                  <div className="space-y-4 rounded-3xl border border-[#D7DCD0] bg-[#FAFBFA] p-4">
                    <p className="text-sm font-bold text-[#1A1C1C]">{form.main.title}</p>
                    {mainBlocks}
                  </div>
                </div>
              </EditorCard>
              {feedbackCard}
            </div>
          ) : form.side ? (
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <EditorCard
                title={form.side.title}
                icon={form.side.icon}
                badges={form.side.badge && [form.side.badge]}
              >
                {sideBlocks}
              </EditorCard>
              <div className="space-y-5">
                {mainCard}
                {feedbackCard}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {mainCard}
              {feedbackCard}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 z-30 rounded-3xl border border-[#D7DCD0] bg-white px-5 py-3 shadow-lg">
          {problems.length > 0 && (
            <div
              role="alert"
              className="mb-3 max-h-40 overflow-y-auto rounded-2xl border border-[#F3B5B0] bg-[#FDE2E0] px-4 py-3 text-xs text-[#8A1C13]"
            >
              <p className="flex items-center gap-1.5 font-bold">
                <TriangleAlert className="h-4 w-4" />
                Not saved yet. Fix {problems.length === 1 ? "this" : "these"} first:
              </p>
              <ul className="mt-1 list-disc space-y-0.5 pl-9">
                {problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-xs text-[#41493B]">
              <span className={`h-2 w-2 rounded-full ${isBusy ? "bg-[#EAB308]" : "bg-[#2B6C00]"}`} />
              {isSaving ? "Saving" : uploads > 0 ? "Uploading file" : problems.length > 0 ? "Not saved" : "Ready to save"} ·{" "}
              <span className="font-bold text-[#1A1C1C]">{form.label}</span>
            </span>
            <div className="flex items-center gap-2">
              {!bulkRow && (
                <PillButton tone="light" disabled={isBusy} onClick={() => save("draft")}>
                  Save as Draft
                </PillButton>
              )}
              <PillButton
                tone="forest"
                disabled={isBusy}
                onClick={() => (bulkRow ? saveRow(bulkRow) : save("active"))}
              >
                <CircleCheck className="h-4 w-4" />
                {bulkRow ? "Save Row" : "Save Question"}
              </PillButton>
            </div>
          </div>
        </div>
      </div>

      <ConfirmActionDialog
        open={warning.warningOpen}
        title="Leave without saving?"
        description="What you typed in this question will be lost."
        confirmLabel="Leave"
        danger
        onCancel={warning.cancelNavigation}
        onConfirm={warning.confirmNavigation}
      />
    </QuestionFormContext.Provider>
  );
};

export default QuestionEditor;
