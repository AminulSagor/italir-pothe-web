"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { ArrowLeft, CircleAlert, CircleCheck, RotateCcw, Save, Sparkles } from "lucide-react";

import InitialsAvatar from "@/components/UI/avatars/initials-avatar";
import ToneBadge from "@/components/UI/badges/tone-badge";
import { CILS_SUBMISSIONS_ROUTE } from "@/constant/cils-exam.constant";
import type { SubmissionDetail } from "@/types/cils-exam/submission.type";

import { submissionStatusMeta } from "../../_utils/submission-status.util";
import SectionScoreCard, { ProvaOverride } from "./section-score-card";

interface SubmissionDetailViewProps {
  detail: SubmissionDetail;
}

const SubmissionDetailView = ({ detail }: SubmissionDetailViewProps) => {
  const { row } = detail;
  const [overrides, setOverrides] = useState<Record<string, ProvaOverride>>({});
  const [auditNote, setAuditNote] = useState("");
  const status = submissionStatusMeta[row.status];

  const finalScore = useMemo(
    () =>
      detail.sections.reduce((total, section) => {
        const sum = section.provas.reduce((acc, prova) => {
          const override = overrides[prova.id];
          return acc + (override?.mode === "manual" ? override.value : prova.aiScore);
        }, 0);
        return total + sum / section.provas.length;
      }, 0),
    [detail.sections, overrides],
  );

  const percent = Math.round((finalScore / row.total) * 100);
  const hasOverrides = Object.values(overrides).some((item) => item.mode === "manual");

  const publish = () => {
    if (hasOverrides && !auditNote.trim()) {
      toast.error("Add an audit note for manual score overrides");
      return;
    }
    toast.success("Result saved and published");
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
            {row.studentName} (#{row.id})
          </span>
        </div>
        <button
          type="button"
          onClick={publish}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
        >
          <Save className="h-4 w-4" />
          Save & Publish Result
        </button>
      </div>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <InitialsAvatar initials={row.initials} tone={status.avatar} size="md" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#202420]">{row.studentName}</h1>
              <ToneBadge tone={hasOverrides ? "dark" : "lime"} icon={<Sparkles className="h-3 w-3" />} className="normal-case">
                {hasOverrides ? "AI + Admin Override" : "AI Auto-Graded"}
              </ToneBadge>
              {detail.failureReason ? (
                <ToneBadge tone="red" icon={<CircleAlert className="h-3 w-3" />} className="normal-case">
                  {detail.failureReason}
                </ToneBadge>
              ) : (
                <ToneBadge tone={status.tone} icon={<CircleCheck className="h-3 w-3" />} className="normal-case">
                  {status.label}
                </ToneBadge>
              )}
            </div>
            <p className="mt-1 text-xs text-[#657069]">
              {detail.examLabel} · {detail.passThreshold}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] px-4 py-2 text-center">
            <p className="text-[10px] font-bold uppercase text-[#657069]">Automated Total</p>
            <p className="text-lg font-bold text-[#202420]">
              {row.score} / {row.total}
            </p>
          </div>
          <div className="px-2 text-center">
            <p className="text-[10px] font-bold uppercase text-[#657069]">Final Score</p>
            <p className="text-lg font-bold text-[#202420]">
              {Number.isInteger(finalScore) ? finalScore : finalScore.toFixed(1)}
              <span className="text-sm text-[#657069]"> / {row.total}</span>
              <span className={`ml-1 text-xs ${detail.failureReason ? "text-[#B42318]" : "text-[#3F7A12]"}`}>
                ({percent}%)
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-base font-bold text-[#202420]">
            Section & Sub-Part Breakdown (Prova 1 & Prova 2)
          </h2>
          <p className="text-xs text-[#657069]">
            Each CILS skill section score (/12) is the combined average of Prova 1 and Prova 2.
            Adjust either part below to recalculate the section average and final outcome.
          </p>
          <button
            type="button"
            onClick={() => {
              setOverrides({});
              toast.success("Scores reset to AI values");
            }}
            className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#DDE3DD] px-3 text-xs font-semibold hover:bg-[#F4F7F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to AI Scores
          </button>
        </div>

        {detail.sections.map((section, index) => (
          <SectionScoreCard
            key={section.skill}
            section={section}
            overrides={overrides}
            defaultOpen={index === 1}
            onOverrideChange={(provaId, override) =>
              setOverrides((current) => ({ ...current, [provaId]: override }))
            }
          />
        ))}

        <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
          <p className="text-sm font-bold text-[#202420]">Administrator Audit Note</p>
          <textarea
            rows={2}
            value={auditNote}
            onChange={(event) => setAuditNote(event.target.value)}
            placeholder="Optional note recorded with any manual score override..."
            className="mt-2 w-full resize-none rounded-xl border border-[#DDE3DD] bg-white px-3 py-2 text-sm outline-none focus:border-[#2E5A12]"
          />
        </div>
      </section>
    </div>
  );
};

export default SubmissionDetailView;
