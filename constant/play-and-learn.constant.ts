import { BookOpenText, Headphones, Mic, PenLine, type LucideIcon } from "lucide-react";

import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

export const PLAY_LEARN_ROUTE = "/admin/play-and-learn";
export const PLAY_LEARN_NEW_REGION_ROUTE = `${PLAY_LEARN_ROUTE}/regions/new`;

export const PLAY_LEARN_SKILLS: PlayLearnSkill[] = ["listening", "reading", "writing", "speaking"];

export interface PlayLearnSkillMeta {
  label: string;
  bankLabel: string;
  icon: LucideIcon;
  iconClassName: string;
  badgeTone: "bright" | "lime" | "gray" | "orange";
  typeUnit: string;
  /** Heading of the audio or picture column. Left out when no question of the skill has one. */
  mediaLabel?: string;
  totalLabel: string;
  draftCaption: string;
  searchPlaceholder: string;
  bankDescription: string;
}

export const PLAY_LEARN_SKILL_META: Record<PlayLearnSkill, PlayLearnSkillMeta> = {
  listening: {
    label: "Listening",
    bankLabel: "Listening",
    icon: Headphones,
    iconClassName: "bg-[#84FB42] text-[#1E4F00]",
    badgeTone: "bright",
    typeUnit: "quiz types",
    mediaLabel: "Audio Status",
    totalLabel: "Total Listening Questions",
    draftCaption: "Pending audio review",
    searchPlaceholder: "Search by question title...",
    bankDescription:
      "Browse, filter, and manage Play & Learn listening questions, test modules, and publication status.",
  },
  reading: {
    label: "Reading",
    bankLabel: "Reading",
    icon: BookOpenText,
    iconClassName: "bg-[#ADF683] text-[#1E4F00]",
    badgeTone: "lime",
    typeUnit: "quiz types",
    totalLabel: "Total Reading Questions",
    draftCaption: "Pending passage review",
    searchPlaceholder: "Search by question title...",
    bankDescription:
      "Browse, filter, and manage Play & Learn reading passages, exercise modules, and comprehension levels.",
  },
  writing: {
    label: "Writing",
    bankLabel: "Writing",
    icon: PenLine,
    iconClassName: "bg-[#EBECE9] text-[#41493B]",
    badgeTone: "gray",
    typeUnit: "task types",
    mediaLabel: "Audio Status",
    totalLabel: "Total Writing Questions",
    draftCaption: "Pending rubric review",
    searchPlaceholder: "Search by writing prompt...",
    bankDescription:
      "Browse, filter, and manage Play & Learn writing prompts, exercise modules, and publication status.",
  },
  speaking: {
    label: "Speaking",
    bankLabel: "Oral",
    icon: Mic,
    iconClassName: "bg-[#FFDCBE] text-[#6B3D00]",
    badgeTone: "orange",
    typeUnit: "oral modes",
    mediaLabel: "Media Status",
    totalLabel: "Total Speaking Prompts",
    draftCaption: "Pending pronunciation & fluency review",
    searchPlaceholder: "Search by question title...",
    bankDescription:
      "Browse, filter, and manage Play & Learn oral prompts, speech validation rules, and publication status.",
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

export const getEditQuestionRoute = (milestoneId: string, skill: PlayLearnSkill, questionId: string): string =>
  `${getSkillBankRoute(milestoneId, skill)}/${questionId}`;

export const getBulkUploadRoute = (milestoneId: string, skill: PlayLearnSkill): string =>
  `${getSkillBankRoute(milestoneId, skill)}/bulk-upload`;

export const getBulkPreviewRoute = (
  milestoneId: string,
  skill: PlayLearnSkill,
  typeId: string,
  rowId: string,
): string => `${getSkillBankRoute(milestoneId, skill)}/create?type=${typeId}&preview=${rowId}`;

export const VISIBILITY_OPTIONS = [
  { value: "draft", label: "Draft (Admin Only)" },
  { value: "live", label: "Live (Learners)" },
];
