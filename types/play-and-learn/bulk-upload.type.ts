import type { MediaStatus, PlayLearnSkill, QuestionContent } from "./question-bank.type";

export type BulkRowStatus = "ready" | "draft" | "fix";

export type BulkMediaFilter = "all" | "missing" | "uploaded";

/** One question of a CSV file before it is checked. */
export interface ParsedBulkRow {
  id: string;
  /** Row number in the spreadsheet. */
  line: number;
  typeId: string;
  content: QuestionContent;
  correctFeedback: string;
  incorrectFeedback: string;
  /** Cells that could not be read. Gone once the question is edited. */
  cellProblems: string[];
}

export interface BulkRowCheck {
  title: string;
  mediaStatus: MediaStatus;
  /** Must be fixed before the question can be saved at all. */
  invalid: string[];
  /** Still to fill in. The question can be saved as a draft. */
  missing: string[];
}

export type BulkUploadRow = ParsedBulkRow & BulkRowCheck;

export interface BulkUploadBatch {
  milestoneId: string;
  skill: PlayLearnSkill;
  fileName: string;
  rows: BulkUploadRow[];
}
