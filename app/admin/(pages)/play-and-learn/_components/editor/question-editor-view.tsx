"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CircleCheck } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import {
  getBulkUploadRoute,
  getCreateQuestionRoute,
  getSkillBankRoute,
  getSkillHubRoute,
  PLAY_LEARN_ROUTE,
  PLAY_LEARN_SKILL_META,
} from "@/constant/play-and-learn.constant";
import { BULK_UPLOAD_BATCHES } from "@/mock/play-and-learn/bulk-upload.mock";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

import { findMilestone, getAreaLabel, getMilestoneLabel } from "../../_utils/milestone-lookup.util";
import { getQuestionTypes, resolveQuestionType } from "../../_utils/question-types.util";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import BulkPreviewStrip from "./bulk-preview-strip";
import EditorBlock from "./editor-block";
import EditorCard from "./editor-card";
import FeedbackCard from "./feedback-card";
import QuestionTypeTabs from "./question-type-tabs";

interface QuestionEditorViewProps {
  milestoneId: string;
  skill: PlayLearnSkill;
  typeId: string | null;
  previewRowId: string | null;
}

const QuestionEditorView = ({ milestoneId, skill, typeId, previewRowId }: QuestionEditorViewProps) => {
  const router = useRouter();
  const lookup = findMilestone(milestoneId);
  const meta = PLAY_LEARN_SKILL_META[skill];
  const types = getQuestionTypes(skill);
  const [activeType, setActiveType] = useState(resolveQuestionType(skill, typeId));

  const batch = BULK_UPLOAD_BATCHES[skill];
  const previewIndex = previewRowId ? batch.rows.findIndex((row) => row.id === previewRowId) : -1;
  const previewRow = previewIndex >= 0 ? batch.rows[previewIndex] : null;
  const isPreview = previewRow !== null;

  if (!lookup) return null;

  const { region, milestone } = lookup;
  const backHref = isPreview ? getBulkUploadRoute(milestoneId, skill) : getSkillBankRoute(milestoneId, skill);

  const changeType = (id: string) => {
    setActiveType(resolveQuestionType(skill, id));
    router.replace(getCreateQuestionRoute(milestoneId, skill, id), { scroll: false });
  };

  const handleSave = (asDraft: boolean) => {
    if (isPreview) {
      toast.success(`Row ${previewIndex + 1} approved for publishing`);
      router.push(getBulkUploadRoute(milestoneId, skill));
      return;
    }
    toast.success(asDraft ? `${activeType.label} saved as draft` : `${activeType.label} question saved`);
    if (!asDraft) router.push(getSkillBankRoute(milestoneId, skill));
  };

  const cards = (
    <>
      <EditorCard {...activeType.config}>
        {activeType.config.blocks.map((block, index) => (
          <EditorBlock key={index} block={block} />
        ))}
      </EditorCard>
      <FeedbackCard feedback={activeType.feedback} oral={skill === "speaking"} />
    </>
  );

  return (
    <div className="space-y-5">
      <BreadcrumbTrail
        items={[
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: "Skill Editor Hub", href: getSkillHubRoute(milestoneId) },
          { label: `${meta.bankLabel} Question Bank`, href: getSkillBankRoute(milestoneId, skill) },
          ...(isPreview ? [{ label: "Bulk Upload Preview", href: getBulkUploadRoute(milestoneId, skill) }] : []),
          { label: isPreview ? "Question Preview" : "Create Questions" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={backHref} label={isPreview ? "Back to Bulk Preview" : `Back to ${meta.bankLabel} QB`} />
        <ContextBadges area={getAreaLabel(region)} milestone={getMilestoneLabel(milestone)} />
      </div>

      <div>
        <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-[#202420] md:text-3xl">
          {isPreview ? "Question Preview" : "Create Questions"}
          <ToneBadge tone="lime" icon={<CircleCheck className="h-3 w-3" />}>
            {activeType.label}
          </ToneBadge>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-[#657069]">{meta.createDescription}</p>
      </div>

      {previewRow && (
        <BulkPreviewStrip row={previewRow} index={previewIndex} total={batch.rows.length} fileName={batch.fileName} />
      )}

      <QuestionTypeTabs types={types} activeId={activeType.id} disabled={isPreview} onChange={changeType} />

      <div key={activeType.id}>
        {activeType.primary ? (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <EditorCard {...activeType.primary}>
              {activeType.primary.blocks.map((block, index) => (
                <EditorBlock key={index} block={block} />
              ))}
            </EditorCard>
            <div className="space-y-5">{cards}</div>
          </div>
        ) : (
          <div className="space-y-5">{cards}</div>
        )}
      </div>

      <div className="sticky bottom-0 z-30 rounded-2xl border border-[#EEF1EE] bg-white/95 shadow-lg backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
          <span className="flex items-center gap-2 text-xs text-[#657069]">
            <span className="h-2 w-2 rounded-full bg-[#2E5A12]" />
            Ready to save · <span className="font-bold text-[#202420]">{activeType.label}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSave(true)}
              className="h-10 rounded-full border border-[#DDE3DD] px-5 text-sm font-semibold text-[#202420] hover:bg-[#F4F7F4]"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
            >
              <CircleCheck className="h-4 w-4" />
              {isPreview ? "Approve Question" : "Save Question"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionEditorView;
