import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type { CilsPart, PartStats, QuestionSetRow, SkillStats } from "@/types/cils-exam/question-set.type";

export interface SkillBankText {
  title: string;
  description: string;
  typeColumn: string;
  uploadLabel: string;
  addLabel: string;
  /** Names of the three number cards: both parts, part 1, part 2. */
  statLabels: [string, string, string];
  /** The cards count questions here and question sets in the other modules. */
  countsQuestions?: boolean;
  showImageReady?: boolean;
}

export const SKILL_BANK_TEXT: Record<CilsSkill, SkillBankText> = {
  listening: {
    title: "Listening Question Bank",
    description: "Filter and manage all CILS listening questions and their audio tracks.",
    typeColumn: "Prova Type",
    uploadLabel: "Bulk Upload",
    addLabel: "Add Listening Item",
    statLabels: ["Total Questions", "Total Dialogues", "Total Announcements"],
    countsQuestions: true,
  },
  reading: {
    title: "Reading Question Bank",
    description: "Filter and manage all CILS reading passages and text matching questions.",
    typeColumn: "Text Type",
    uploadLabel: "Bulk Upload",
    addLabel: "Add Reading Question",
    statLabels: ["Total Passages", "Cloze Passages", "Text Matching"],
  },
  writing: {
    title: "Writing Question Bank",
    description: "Filter and manage all CILS writing tasks.",
    typeColumn: "Question Type",
    uploadLabel: "Bulk Import",
    addLabel: "Add Writing Question",
    statLabels: ["Total Prompts", "Image Descriptions", "Short Messages"],
    showImageReady: true,
  },
  speaking: {
    title: "Oral Question Bank List",
    description: "Browse the oral exam prompts of both speaking parts, with quick actions to edit or delete.",
    typeColumn: "Question Type",
    uploadLabel: "Bulk Import",
    addLabel: "Add Oral Questions",
    statLabels: ["Total Prompts", "Roleplay Dialogues", "Solo Monologues"],
  },
};

/** The same names as in the backend. */
export const PART_LABELS: Record<CilsSkill, Record<CilsPart, string>> = {
  listening: { 1: "Dialogue", 2: "Announcement" },
  reading: { 1: "Cloze Passage", 2: "Text Matching" },
  writing: { 1: "Image Description", 2: "Short Messages" },
  speaking: { 1: "Roleplay Dialogue", 2: "Solo Monologue" },
};

/** What one set holds, for example "6 Blanks" or "2 Roles". */
const ITEM_NAMES: Record<CilsSkill, Record<CilsPart, string>> = {
  listening: { 1: "Question", 2: "Question" },
  reading: { 1: "Blank", 2: "Text" },
  writing: { 1: "Question", 2: "Message" },
  speaking: { 1: "Role", 2: "Option" },
};

export const PART_TONES = { 1: "lime", 2: "orange" } as const;

export const countLabel = (count: number, name: string): string => `${count} ${name}${count === 1 ? "" : "s"}`;

export const getItemCountLabel = ({ skill, part, itemCount }: QuestionSetRow): string =>
  countLabel(itemCount, ITEM_NAMES[skill][part]);

export const sumParts = (parts: PartStats[], key: "sets" | "questions"): number =>
  parts.reduce((sum, part) => sum + part[key], 0);

export const sumSkills = (skills: SkillStats[], key: "sets" | "questions"): number =>
  skills.reduce((sum, { parts }) => sum + sumParts(parts, key), 0);
