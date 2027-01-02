"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Info, LoaderCircle, Save, TriangleAlert } from "lucide-react";

import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import PageHeader from "@/components/UI/headers/page-header";
import { CILS_SKILL_META, getNewSetRoute, getSkillBankRoute } from "@/constant/cils-exam.constant";
import { useUnsavedChangesWarning } from "@/hooks/use-unsaved-changes-warning";
import { createQuestionSet, updateQuestionSet } from "@/service/cils-exam/question-set.service";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type {
  CilsPart,
  QuestionSetDetails,
  QuestionSetStatus,
  SetContent,
  SetFile,
} from "@/types/cils-exam/question-set.type";

import { SET_FORMS } from "../../_forms/set-forms";
import { SetFormContext, type SetFormState } from "../../_hooks/use-set-form";
import { describeSetProblem, readProblems } from "../../_utils/set-problem.util";
import PartTabs from "./shared/part-tabs";
import QuestionTitleCard from "./shared/question-title-card";

interface SetEditorProps {
  skill: CilsSkill;
  part: CilsPart;
  /** Left out for a new set. */
  saved?: QuestionSetDetails;
}

const PARTS: CilsPart[] = [1, 2];

const SetEditor = ({ skill, part, saved }: SetEditorProps) => {
  const router = useRouter();
  const form = SET_FORMS[skill][part];

  const [title, setTitle] = useState(saved?.title ?? "");
  const [content, setContent] = useState<SetContent>(() => saved?.content ?? form.createContent());
  const [files, setFiles] = useState<Record<string, SetFile>>(() =>
    Object.fromEntries((saved?.files ?? []).map((file) => [file.fileId, file])),
  );
  const [uploads, setUploads] = useState(0);
  const [isDirty, setIsDirty] = useState(false);
  const [savingAs, setSavingAs] = useState<QuestionSetStatus | null>(null);
  const [problems, setProblems] = useState<string[]>([]);
  const problemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (problems.length) problemsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [problems]);

  const warning = useUnsavedChangesWarning(isDirty);
  const isBusy = savingAs !== null || uploads > 0;

  const formState: SetFormState = {
    content,
    files,
    update: (change) => {
      setIsDirty(true);
      setContent(change);
    },
    addFile: (file) => setFiles((current) => ({ ...current, [file.fileId]: file })),
    trackUpload: (upload) => {
      setUploads((count) => count + 1);
      void upload.finally(() => setUploads((count) => count - 1));
    },
  };

  const save = async (status: QuestionSetStatus) => {
    const payload = { title: title.trim(), content: form.toSaved?.(content) ?? content, status };

    setSavingAs(status);
    setProblems([]);
    try {
      if (saved) await updateQuestionSet(saved.id, payload);
      else await createQuestionSet({ skill, part, ...payload });

      setIsDirty(false);
      toast.success(status === "draft" ? "Saved as draft" : "Saved and published");
      router.push(getSkillBankRoute(skill));
    } catch (error) {
      setProblems(readProblems(error).map(describeSetProblem));
      setSavingAs(null);
    }
  };

  return (
    <SetFormContext.Provider value={formState}>
      <div className="space-y-6">
        <p className="text-xs text-[#657069]">
          CILS Question Bank <span className="mx-1">›</span>
          {CILS_SKILL_META[skill].label} Bank <span className="mx-1">›</span>
          <span className="font-semibold text-[#2E5A12]">{form.breadcrumb}</span>
        </p>
        <PageHeader
          backHref={getSkillBankRoute(skill)}
          title={form.title}
          description={form.description}
          actions={
            <>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => save("draft")}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DDE3DD] bg-white px-5 text-sm font-semibold text-[#202420] hover:bg-[#F4F7F4] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingAs === "draft" && <LoaderCircle className="h-4 w-4 animate-spin" />}
                Save as Draft
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => save("published")}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingAs === "published" ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {uploads > 0 ? "Uploading file..." : form.publishLabel}
              </button>
            </>
          }
        />

        {problems.length > 0 && (
          <div
            ref={problemsRef}
            role="alert"
            className="rounded-2xl border border-[#F3B5B0] bg-[#FDE2E0] px-4 py-3 text-xs text-[#8A1C13]"
          >
            <p className="flex items-center gap-1.5 font-bold">
              <TriangleAlert className="h-4 w-4" />
              Not saved yet. Fix {problems.length === 1 ? "this" : "these"} first:
            </p>
            <ul className="mt-1 max-h-48 list-disc space-y-0.5 overflow-y-auto pl-9">
              {problems.map((problem) => (
                <li key={problem}>{problem}</li>
              ))}
            </ul>
          </div>
        )}

        {saved?.status === "published" && (
          <p className="flex items-center gap-2 rounded-2xl border border-[#F3D3B5] bg-[#FDF3EA] px-4 py-3 text-xs font-semibold text-[#8A4B08]">
            <Info className="h-4 w-4 shrink-0" />
            This question is live. Your changes reach new exams only. Exams that already started stay the same.
          </p>
        )}

        <PartTabs
          parts={PARTS.map((id) => ({
            id: String(id),
            title: SET_FORMS[skill][id].tabTitle,
            subtitle: SET_FORMS[skill][id].tabSubtitle,
            icon: SET_FORMS[skill][id].icon,
            countLabel: id === part ? form.getCountLabel(content) : undefined,
          }))}
          activeId={String(part)}
          locked={saved !== undefined || isBusy}
          onChange={(id) => {
            const next: CilsPart = id === "2" ? 2 : 1;

            if (next === part) return;
            warning.requestAction(() => router.replace(getNewSetRoute(skill, next), { scroll: false }));
          }}
        />

        <QuestionTitleCard
          value={title}
          onChange={(value) => {
            setIsDirty(true);
            setTitle(value);
          }}
        />

        <form.Editor />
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
    </SetFormContext.Provider>
  );
};

export default SetEditor;
