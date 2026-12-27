export type PlayLearnSkill = "listening" | "reading" | "writing" | "speaking";

export type QuestionStatus = "active" | "draft";

export type MediaStatus = "uploaded" | "missing" | "none";

export interface SkillSummary {
  skill: PlayLearnSkill;
  activeTypes: number;
  questions: number;
}

export interface HubQuestionRow {
  id: string;
  prompt: string;
  skill: PlayLearnSkill;
  format: string;
  typeId: string;
}

export interface SkillQuestionRow {
  id: string;
  title: string;
  createdAt: string;
  media: MediaStatus;
  status: QuestionStatus;
  typeId: string;
}

export interface SkillBankStats {
  total: number;
  totalCaption: string;
  drafts: number;
  draftsCaption: string;
}

export type BankStatusFilter = "all" | QuestionStatus;
