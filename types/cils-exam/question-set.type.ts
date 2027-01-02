import type { CilsSkill } from "./question-bank.type";

export type CilsPart = 1 | 2;

export type QuestionSetStatus = "draft" | "published";

export type SetMediaStatus = "none" | "missing" | "uploaded";

/** One question set is one part of a module, with all of its questions. */
export interface QuestionSetRow {
  id: string;
  skill: CilsSkill;
  part: CilsPart;
  label: string;
  title: string;
  itemCount: number;
  mediaStatus: SetMediaStatus;
  status: QuestionSetStatus;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionSetPage {
  items: QuestionSetRow[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface QuestionSetListParams {
  skill?: CilsSkill;
  part?: CilsPart;
  search?: string;
  page: number;
  limit: number;
}

export interface PartStats {
  part: CilsPart;
  label: string;
  sets: number;
  publishedSets: number;
  questions: number;
}

export interface SkillStats {
  skill: CilsSkill;
  parts: PartStats[];
}

export interface SetFile {
  fileId: string;
  url: string;
  originalName: string;
  durationSeconds: number | null;
}

export interface ListeningQuestion {
  /** Where the question is in the audio, such as "01:25". */
  start: string;
  end: string;
  question: string;
  options: string[];
  correctIndex: number | null;
}

export interface ListeningContent {
  audioFileId: string | null;
  questions: ListeningQuestion[];
}

export interface ClozeContent {
  passageTitle: string;
  /** Answers are in [brackets]. The solved example is in {braces}. */
  passage: string;
  distractors: string[];
}

export interface MatchingContent {
  /** In the order A, B, C. */
  continuations: string[];
  /** The key is the letter of the right continuation. */
  texts: { prompt: string; key: string }[];
}

export interface ImageWritingContent {
  taskTitle: string;
  instructions: string;
  minWords: number;
  maxWords: number;
  images: { imageFileId: string | null; modelAnswer: string; gradingCriteria: string }[];
}

export interface MessagesContent {
  minWords: number;
  maxWords: number;
  gradingCriteria: string;
  messages: { title: string; prompt: string; modelAnswer: string }[];
}

export interface RoleplayContent {
  roles: { scenarioTitle: string; roleTitle: string; prompt: string }[];
}

export interface MonologueContent {
  instructions: string;
  speakingSeconds: number;
  prepSeconds: number;
  topics: { title: string; prompt: string }[];
}

export type SetContent =
  | ListeningContent
  | ClozeContent
  | MatchingContent
  | ImageWritingContent
  | MessagesContent
  | RoleplayContent
  | MonologueContent;

export interface QuestionSetDetails extends QuestionSetRow {
  content: SetContent;
  files: SetFile[];
}

export interface SaveQuestionSetPayload {
  title: string;
  content: SetContent;
  status: QuestionSetStatus;
}

/** A row of a CSV file. Its content may be incomplete. */
export interface BulkSet {
  part: CilsPart;
  title: string;
  content: Record<string, unknown>;
}

export interface BulkSetCheck {
  label: string;
  itemCount: number;
  mediaStatus: SetMediaStatus;
  problems: string[];
}

export interface BulkImportResult {
  created: number;
  published: number;
  drafts: number;
}
