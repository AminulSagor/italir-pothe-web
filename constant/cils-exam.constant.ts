import { BookOpenText, Headphones, Mic, PenLine, type LucideIcon } from "lucide-react";

import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type { CilsPart } from "@/types/cils-exam/question-set.type";

export const CILS_QUESTION_BANK_ROUTE = "/admin/cils-question-bank";
export const CILS_SUBMISSIONS_ROUTE = "/admin/cils-submissions";

export const CILS_SKILLS: CilsSkill[] = ["listening", "reading", "writing", "speaking"];

export interface CilsSkillMeta {
  label: string;
  icon: LucideIcon;
  iconClassName: string;
  badgeTone: "lime" | "gray" | "orange";
}

export const CILS_SKILL_META: Record<CilsSkill, CilsSkillMeta> = {
  listening: {
    label: "Listening",
    icon: Headphones,
    iconClassName: "bg-[#C8F5A0] text-[#2E5A12]",
    badgeTone: "lime",
  },
  reading: {
    label: "Reading",
    icon: BookOpenText,
    iconClassName: "bg-[#EEF0EE] text-[#3A433C]",
    badgeTone: "gray",
  },
  writing: {
    label: "Writing",
    icon: PenLine,
    iconClassName: "bg-[#FDE2CC] text-[#B45309]",
    badgeTone: "orange",
  },
  speaking: {
    label: "Speaking",
    icon: Mic,
    iconClassName: "bg-[#C8F5A0] text-[#2E5A12]",
    badgeTone: "lime",
  },
};

export const getSkillBankRoute = (skill: CilsSkill): string =>
  `${CILS_QUESTION_BANK_ROUTE}/${skill}`;

export const getSkillEditorRoute = (skill: CilsSkill): string =>
  `${CILS_QUESTION_BANK_ROUTE}/${skill}/editor`;

export const getNewSetRoute = (skill: CilsSkill, part: CilsPart): string =>
  `${getSkillEditorRoute(skill)}?part=${part}`;

export const getEditSetRoute = (skill: CilsSkill, id: string): string =>
  `${getSkillEditorRoute(skill)}?id=${id}`;

export const getSubmissionDetailRoute = (id: string): string =>
  `${CILS_SUBMISSIONS_ROUTE}/${id}`;
