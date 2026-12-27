import { BookOpenText, Headphones, Mic, PenLine, type LucideIcon } from "lucide-react";

import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

export const PLAY_LEARN_ROUTE = "/admin/play-and-learn";
export const PLAY_LEARN_STUDENTS_ROUTE = `${PLAY_LEARN_ROUTE}/student-progress`;
export const PLAY_LEARN_NEW_REGION_ROUTE = `${PLAY_LEARN_ROUTE}/regions/new`;
export const PLAY_LEARN_DEFAULT_MILESTONE_ID = "m4";

export const PLAY_LEARN_SKILLS: PlayLearnSkill[] = ["listening", "reading", "writing", "speaking"];

export interface PlayLearnSkillMeta {
  label: string;
  bankLabel: string;
  icon: LucideIcon;
  iconClassName: string;
  badgeTone: "lime" | "gray" | "orange";
  typeUnit: string;
  mediaLabel: string;
  bankDescription: string;
  createDescription: string;
}

export const PLAY_LEARN_SKILL_META: Record<PlayLearnSkill, PlayLearnSkillMeta> = {
  listening: {
    label: "Listening",
    bankLabel: "Listening",
    icon: Headphones,
    iconClassName: "bg-[#C8F5A0] text-[#2E5A12]",
    badgeTone: "lime",
    typeUnit: "quiz types",
    mediaLabel: "Audio Status",
    bankDescription: "Browse, filter, and manage Play & Learn listening questions, test modules, and publication status.",
    createDescription: "Choose a Play & Learn listening format, attach Italian audio, and configure the interactive prompt.",
  },
  reading: {
    label: "Reading",
    bankLabel: "Reading",
    icon: BookOpenText,
    iconClassName: "bg-[#DDF3C9] text-[#2E5A12]",
    badgeTone: "lime",
    typeUnit: "quiz types",
    mediaLabel: "Passage",
    bankDescription: "Browse, filter, and manage Play & Learn reading passages, exercise modules, and comprehension levels.",
    createDescription: "Wrap the reading passage, configure the answer logic, and publish it to the learner trail.",
  },
  writing: {
    label: "Writing",
    bankLabel: "Writing",
    icon: PenLine,
    iconClassName: "bg-[#EEF0EE] text-[#3A433C]",
    badgeTone: "gray",
    typeUnit: "task types",
    mediaLabel: "Prompt Media",
    bankDescription: "Browse, filter, and manage Play & Learn writing prompts, task modules, and grading status.",
    createDescription: "Choose a Play & Learn writing format, configure passages or text analysis prompts, and publish to the learner trail.",
  },
  speaking: {
    label: "Speaking",
    bankLabel: "Oral",
    icon: Mic,
    iconClassName: "bg-[#FDE2CC] text-[#B45309]",
    badgeTone: "orange",
    typeUnit: "oral modes",
    mediaLabel: "Model Audio",
    bankDescription: "Browse, filter, and manage Play & Learn oral prompts, speech validation rules, and publication status.",
    createDescription: "Configure the spoken roleplay headline, café or travel scenario description, Italian cue phrase, and expected spoken response.",
  },
};

export const isPlayLearnSkill = (value: string): value is PlayLearnSkill =>
  PLAY_LEARN_SKILLS.includes(value as PlayLearnSkill);

export const getRegionConfigRoute = (regionId: string): string =>
  `${PLAY_LEARN_ROUTE}/regions/${regionId}`;

export const getNewMilestoneRoute = (regionId: string): string =>
  `${PLAY_LEARN_ROUTE}/regions/${regionId}/milestones/new`;

export const getMilestoneConfigRoute = (milestoneId: string): string =>
  `${PLAY_LEARN_ROUTE}/milestones/${milestoneId}/configure`;

export const getSkillHubRoute = (milestoneId: string): string =>
  `${PLAY_LEARN_ROUTE}/milestones/${milestoneId}`;

export const getSkillBankRoute = (milestoneId: string, skill: PlayLearnSkill): string =>
  `${getSkillHubRoute(milestoneId)}/${skill}`;

export const getCreateQuestionRoute = (
  milestoneId: string,
  skill: PlayLearnSkill,
  typeId?: string,
): string => {
  const base = `${getSkillBankRoute(milestoneId, skill)}/create`;
  return typeId ? `${base}?type=${typeId}` : base;
};

export const getBulkUploadRoute = (milestoneId: string, skill: PlayLearnSkill): string =>
  `${getSkillBankRoute(milestoneId, skill)}/bulk-upload`;

export const getBulkPreviewRoute = (
  milestoneId: string,
  skill: PlayLearnSkill,
  typeId: string,
  rowId: string,
): string => `${getSkillBankRoute(milestoneId, skill)}/create?type=${typeId}&preview=${rowId}`;
