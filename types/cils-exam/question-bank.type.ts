export type CilsSkill = "listening" | "reading" | "writing" | "speaking";

export type BankBadgeTone = "lime" | "orange" | "gray";

export interface SkillSummary {
  skill: CilsSkill;
  label: string;
  total: number;
}

export interface QuestionBankItem {
  id: string;
  title: string;
  skill: CilsSkill;
  prova: 1 | 2;
}

export interface SkillBankStat {
  id: string;
  label: string;
  value: string;
}

export interface SkillBankRow {
  id: string;
  title: string;
  type: string;
  typeTone: BankBadgeTone;
  questionCount: string;
  cefr?: string;
  imageReady?: boolean;
}

export interface SkillBankConfig {
  skill: CilsSkill;
  title: string;
  totalLabel: string;
  description: string;
  searchPlaceholder: string;
  titleColumn: string;
  typeColumn: string;
  uploadLabel: string;
  addLabel: string;
  stats: SkillBankStat[];
  typeFilters: string[];
  showCefr: boolean;
  showImageReady: boolean;
  rows: SkillBankRow[];
}

export type BulkImportRowStatus = "mapped" | "review";

export interface BulkImportRow {
  id: string;
  title: string;
  subtitle: string;
  timing: string;
  keyLabel: string;
  detail: string;
  status: BulkImportRowStatus;
}

export interface BulkImportConfig {
  title: string;
  badge: string;
  description: string;
  primaryDrop: { title: string; formats: string; fileName: string; fileMeta: string };
  secondaryDrop: { title: string; formats: string; fileName: string; fileMeta: string };
  rows: BulkImportRow[];
}
