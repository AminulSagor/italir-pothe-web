export type StudentProgressStatus = "completed" | "on-track";

export type StudentSort = "progress-desc" | "progress-asc" | "duration-desc";

export interface StudentProgressRow {
  id: string;
  name: string;
  initials: string;
  cohort: string;
  region: number;
  milestone: number;
  progress: number;
  completedChapters: number;
  totalChapters: number;
  activeDuration: string;
  activeMinutes: number;
  weeklyDuration: string;
  lastActive: string;
  status: StudentProgressStatus;
}
