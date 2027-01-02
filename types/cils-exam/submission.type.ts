import type { CilsSkill } from "./question-bank.type";
import type { CilsPart, SetContent, SetFile } from "./question-set.type";

/** Pending means that the AI has not finished marking. */
export type SubmissionStatus = "passed" | "failed" | "pending";

export type SubmissionFilter = "all" | SubmissionStatus;

export interface SubmissionRow {
  id: string;
  /** Short name of the exam, such as "CILS-A2-1F3A9C07". */
  code: string;
  student: { name: string | null; email: string | null };
  attempt: number;
  finishedAt: string;
  status: SubmissionStatus;
  totalScore: number;
  maxTotalScore: number;
  hasAdminMarks: boolean;
  isPublished: boolean;
  /** When the student gets the result without an admin. */
  resultAt: string | null;
}

export interface SubmissionCounts {
  total: number;
  passed: number;
  failed: number;
  pending: number;
  overridden: number;
}

export interface SubmissionPage {
  items: SubmissionRow[];
  counts: SubmissionCounts;
  /** Of the last 30 days. */
  stats: SubmissionCounts;
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface SubmissionListParams {
  status?: SubmissionStatus;
  search?: string;
  page: number;
  limit: number;
}

export interface ReviewedAnswer {
  question: string;
  correct: string;
  /** Empty when the student left it open. */
  given: string;
  isCorrect: boolean;
}

export interface WritingResponse {
  imageIndex?: number | null;
  text?: string;
  replies?: string[];
}

export interface SpeakingResponse {
  roleIndex?: number | null;
  topicIndex?: number | null;
  turns?: { speaker: "examiner" | "student"; text: string }[];
}

export interface SubmissionPart {
  part: CilsPart;
  label: string;
  /** Not rounded. Null while it is not marked. */
  aiScore: number | null;
  /** Mark of the admin that the student sees. */
  publishedMark: number | null;
  /** Mark of the admin that was saved last. */
  savedMark: number | null;
  feedback: string | null;
  content: SetContent;
  response: unknown;
  /** Only for listening and reading. */
  answers: ReviewedAnswer[] | null;
  files: SetFile[];
  recording: SetFile | null;
}

export interface SubmissionModule {
  skill: CilsSkill;
  parts: SubmissionPart[];
}

export interface SubmissionDetails extends SubmissionRow {
  passMarks: { module: number; total: number };
  note: string | null;
  reviewedAt: string | null;
  modules: SubmissionModule[];
}

export interface SaveMarksPayload {
  /** Parts that are not in the list keep the mark of the AI. */
  marks: { skill: CilsSkill; part: CilsPart; score: number }[];
  note: string;
}
