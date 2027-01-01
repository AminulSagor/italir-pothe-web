import type { PlayLearnVisibility } from "./milestone-map.type";

export type PlayLearnSkill = "listening" | "reading" | "writing" | "speaking";

export type QuestionStatus = "active" | "draft";

export type MediaStatus = "uploaded" | "missing" | "none";

export type BankStatusFilter = "all" | QuestionStatus;

/** Pass mark and publishing of one skill of a milestone. */
export interface SkillTrail {
  milestoneId: string;
  skill: PlayLearnSkill;
  activeCount: number;
  passMark: number | null;
  passMarkConfirmed: boolean;
  suggestedPassMark: number;
  canPublish: boolean;
  hasUnpublishedChanges: boolean;
  publishedCount: number;
  publishedPassMark: number | null;
  publishedAt: string | null;
}

export interface SkillSummary extends SkillTrail {
  questionCount: number;
  typeCount: number;
}

export interface MilestoneHub {
  milestone: {
    id: string;
    title: string;
    description: string;
    iconName: string;
    status: PlayLearnVisibility;
    region: { id: string; title: string };
  };
  skills: SkillSummary[];
}

export interface QuestionRow {
  id: string;
  skill: PlayLearnSkill;
  type: string;
  typeLabel: string;
  title: string;
  mediaStatus: MediaStatus;
  status: QuestionStatus;
  isPublished: boolean;
  createdAt: string;
}

export interface QuestionPage {
  items: QuestionRow[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface SkillQuestionPage extends QuestionPage {
  trail: SkillTrail;
  stats: { total: number; drafts: number };
}

export interface QuestionListParams {
  search?: string;
  skill?: PlayLearnSkill;
  type?: string;
  status?: QuestionStatus;
  page: number;
  limit: number;
}

export interface QuestionFile {
  fileId: string;
  url: string;
  originalName: string;
  durationSeconds: number | null;
}

export type QuestionContent = Record<string, unknown>;

export interface QuestionDetails extends QuestionRow {
  milestoneId: string;
  content: QuestionContent;
  correctFeedback: string;
  incorrectFeedback: string;
  files: QuestionFile[];
  trail: SkillTrail;
}

export interface SaveQuestionPayload {
  content: QuestionContent;
  correctFeedback: string;
  incorrectFeedback: string;
  status: QuestionStatus;
}
