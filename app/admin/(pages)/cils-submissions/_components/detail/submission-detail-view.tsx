"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { ArrowLeft, BadgeCheck, CircleAlert, CircleCheck, Hourglass, RotateCcw, Save, Sparkles } from "lucide-react";

import InitialsAvatar from "@/components/UI/avatars/initials-avatar";
import ToneBadge from "@/components/UI/badges/tone-badge";
import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import { CILS_SKILL_META, CILS_SUBMISSIONS_ROUTE } from "@/constant/cils-exam.constant";
import { publishSubmission, saveSubmissionMarks } from "@/service/cils-exam/submission.service";
import type { SaveMarksPayload, SubmissionDetails } from "@/types/cils-exam/submission.type";
import { getInitials } from "@/utils/initials.util";

import {
  differsFrom,
  getOutcome,
  type MarkInputs,
  MAX_MODULE_SCORE,
  readSavedMarks,
  toMarks,
} from "../../_utils/marks.util";
import {
  formatSubmissionDate,
  getGradingState,
  getStudentName,
  gradingStateMeta,
  submissionStatusMeta,
} from "../../_utils/submission-status.util";
import SectionScoreCard from "./section-score-card";

interface SubmissionDetailViewProps {
  submission: SubmissionDetails;
  onSaved: (submission: SubmissionDetails) => void;
}

const MAX_NOTE_LENGTH = 500;

const statusIcons = { passed: CircleCheck, failed: CircleAlert, pending: Hourglass };

const SubmissionDetailView = ({ submission, onSaved }: SubmissionDetailViewProps) => {
  const { modules, passMarks, maxTotalScore } = submission;
  const [inputs, setInputs] = useState<MarkInputs>(() => readSavedMarks(modules));
  const [note, setNote] = useState(submission.note ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const name = getStudentName(submission);
  const isPending = submission.status === "pending";
  const automatic = getOutcome(submission, {});
  const final = getOutcome(submission, inputs);
  const percent = Math.round((final.total / maxTotalScore) * 100);

  const hasPassed = !final.failedSkills.length && final.total >= passMarks.total;
  const status = !final.isComplete ? "pending" : hasPassed ? "passed" : "failed";
  const statusMeta = submissionStatusMeta[status];
  const StatusIcon = statusIcons[status];
  const failedNames = final.failedSkills.map((skill) => CILS_SKILL_META[skill].label).join(", ");
  const grading =
    gradingStateMeta[getGradingState(submission.status, Object.values(inputs).some((input) => input !== undefined))];

  const canSave =
    !isPending && (differsFrom("savedMark", modules, inputs) || note.trim() !== (submission.note ?? ""));
  const canPublish = !isPending && (!submission.isPublished || differsFrom("publishedMark", modules, inputs));

  const send = async (
    request: (id: string, payload: SaveMarksPayload) => Promise<SubmissionDetails>,
    message: string,
  ) => {
    const marks = toMarks(modules, inputs);
    if (!marks) {
      toast.error("A mark goes from 0 to 6 in steps of 0.5.");
      return;
    }

    setIsSaving(true);
    try {
      const saved = await request(submission.id, { marks, note: note.trim() });
      onSaved(saved);
      setInputs(readSavedMarks(saved.modules));
      toast.success(message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSaving(false);
    }
  };

  const publish = async () => {
    await send(publishSubmission, "Result saved and published");
    setIsConfirmOpen(false);
  };

  const getResultInfo = (): string => {
    if (submission.isPublished) {
      return differsFrom("publishedMark", modules, inputs)
        ? "The student still sees the old marks. Publish to send the new ones."
        : "The student sees these marks.";
    }
    if (isPending) return "The AI is still marking. You can change the marks when it has finished.";
    return submission.resultAt
      ? `The student gets the AI marks on ${formatSubmissionDate(submission.resultAt)}, unless you publish before.`
      : "The student does not see the result yet.";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#657069]">
          <Link
            href={CILS_SUBMISSIONS_ROUTE}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3DD] bg-white px-3 py-1.5 font-semibold text-[#202420] hover:bg-[#F4F7F4]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Submissions
          </Link>
          CILS Submissions <span>›</span>
          <span className="font-semibold text-[#2E5A12]">
            {name} (#{submission.code})
          </span>
        </div>
        <button
          type="button"
          disabled={!canPublish || isSaving}
          onClick={() => setIsConfirmOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <BadgeCheck className="h-4 w-4" />
          Save & Publish Result
        </button>
      </div>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
        <div className="flex min-w-0 items-start gap-3">
          <InitialsAvatar initials={getInitials(name)} tone={statusMeta.avatar} size="md" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#202420]">{name}</h1>
              <ToneBadge tone={grading.tone} icon={<Sparkles className="h-3 w-3" />} className="normal-case">
                {grading.label}
              </ToneBadge>
              <ToneBadge tone={statusMeta.tone} icon={<StatusIcon className="h-3 w-3" />} className="normal-case">
                {statusMeta.label}
                {status === "failed" && failedNames && ` (${failedNames} below ${passMarks.module}/${MAX_MODULE_SCORE})`}
              </ToneBadge>
            </div>
            <p className="mt-1 text-xs text-[#657069]">
              CILS A2 Simulation · Attempt {submission.attempt} · Submitted {formatSubmissionDate(submission.finishedAt)}{" "}
              · Pass threshold: {passMarks.total} / {maxTotalScore} (min {passMarks.module} per section)
            </p>
            <p className="mt-1 text-xs font-semibold text-[#2E5A12]">{getResultInfo()}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] px-4 py-2 text-center">
            <p className="text-[10px] font-bold uppercase text-[#657069]">Automated Total</p>
            <p className="text-lg font-bold text-[#202420]">
              {automatic.total} / {maxTotalScore}
            </p>
          </div>
          <div className="px-2 text-center">
            <p className="text-[10px] font-bold uppercase text-[#657069]">Final Score</p>
            <p className="text-lg font-bold text-[#202420]">
              {final.total}
              <span className="text-sm text-[#657069]"> / {maxTotalScore}</span>
              <span className={`ml-1 text-xs ${status === "failed" ? "text-[#B42318]" : "text-[#3F7A12]"}`}>
                ({final.isComplete ? `${percent}%` : "Partial"})
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-base font-bold text-[#202420]">Section & Sub-Part Breakdown (Prova 1 & Prova 2)</h2>
          <p className="text-xs text-[#657069]">
            Each CILS skill section score (/12) is the sum of Prova 1 (/6) and Prova 2 (/6), rounded to a whole number.
            Adjust either part below to recalculate the section score and final outcome.
          </p>
          <button
            type="button"
            disabled={isPending || isSaving}
            onClick={() => setInputs({})}
            className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#DDE3DD] px-3 text-xs font-semibold hover:bg-[#F4F7F4] disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to AI Scores
          </button>
        </div>

        {modules.map((module) => (
          <SectionScoreCard
            key={module.skill}
            module={module}
            passMark={passMarks.module}
            inputs={inputs}
            disabled={isPending || isSaving}
            onMarkChange={(key, input) => setInputs((current) => ({ ...current, [key]: input }))}
          />
        ))}

        <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
          <label htmlFor="audit-note" className="text-sm font-bold text-[#202420]">
            Administrator Audit Note
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <input
              id="audit-note"
              value={note}
              maxLength={MAX_NOTE_LENGTH}
              disabled={isPending || isSaving}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Optional note recorded with any manual score override..."
              className="h-10 min-w-0 flex-1 rounded-xl border border-[#DDE3DD] bg-white px-3 text-sm outline-none focus:border-[#2E5A12]"
            />
            <button
              type="button"
              disabled={!canSave || isSaving}
              onClick={() => send(saveSubmissionMarks, "Score overrides saved. The student does not see them yet.")}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#B5F27A] px-5 text-sm font-semibold text-[#1F3D0C] hover:bg-[#A3E665] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              Apply Score Overrides
            </button>
          </div>
        </div>
      </section>

      <ConfirmActionDialog
        open={isConfirmOpen}
        title="Publish this result?"
        description={`${name} will see ${final.total} / ${maxTotalScore} (${statusMeta.label}) and get a notification.`}
        confirmLabel="Publish"
        isSubmitting={isSaving}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={publish}
      />
    </div>
  );
};

export default SubmissionDetailView;
