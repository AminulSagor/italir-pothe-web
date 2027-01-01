import type { BulkUploadBatch } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

/** Carries the chosen file from the question bank to the preview page. */
let waiting: BulkUploadBatch | null = null;

export const keepBulkBatch = (batch: BulkUploadBatch | null): void => {
  waiting = batch;
};

export const readBulkBatch = (milestoneId: string, skill: PlayLearnSkill): BulkUploadBatch | null =>
  waiting?.milestoneId === milestoneId && waiting.skill === skill ? waiting : null;
