import type { CilsSkill } from "./question-bank.type";

export type SubmissionStatus = "passed" | "failed" | "pending";

export type GradingState = "auto" | "queued" | "override";

export interface SubmissionRow {
  id: string;
  studentName: string;
  initials: string;
  attempt: number;
  submittedAt: string;
  score: number;
  total: number;
  percentLabel: string;
  status: SubmissionStatus;
  grading: GradingState;
}

export interface SubmissionStat {
  id: string;
  label: string;
  value: string;
  caption: string;
}

export interface ProvaScore {
  id: string;
  title: string;
  aiScore: number;
  max: number;
  resultLabel: string;
  resultTone: "lime" | "red";
}

export interface PreviewChoiceItem {
  id: string;
  question: string;
  options: string[];
  studentIndex: number;
  correctIndex: number;
}

export interface PreviewTextItem {
  id: string;
  title: string;
  prompt: string;
  answer: string;
  wordLabel: string;
  hasImage?: boolean;
}

export interface SectionPreview {
  title: string;
  matchedLabel: string;
  choices?: PreviewChoiceItem[];
  texts?: PreviewTextItem[];
}

export interface SubmissionSection {
  skill: CilsSkill;
  label: string;
  passed: boolean;
  provas: ProvaScore[];
  preview: SectionPreview;
}

export interface SubmissionDetail {
  row: SubmissionRow;
  examLabel: string;
  passThreshold: string;
  failureReason: string | null;
  sections: SubmissionSection[];
}
