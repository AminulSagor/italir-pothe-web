export type BulkRowStatus = "ready" | "draft";

export type BulkRowFilter = "all" | "needs-audio" | "audio-ready";

export interface BulkUploadRow {
  id: string;
  title: string;
  typeId: string;
  module: string;
  status: BulkRowStatus;
  audioFile?: string;
  needsImage?: boolean;
}

export interface BulkUploadBatch {
  fileName: string;
  rows: BulkUploadRow[];
}
