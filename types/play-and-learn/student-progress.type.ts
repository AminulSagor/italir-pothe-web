export type StudentSort = "progress-desc" | "progress-asc" | "duration-desc";

export interface StudentProgressRow {
  id: string;
  name: string;
  /** Bought courses, newest first. Empty for a free user. */
  courses: string[];
  /** Where the student is on the map. Empty while nothing is published. */
  milestone: { region: number; number: number; title: string } | null;
  progress: number;
  completedMilestones: number;
  totalMilestones: number;
  activeSeconds: number;
  /** Active time of the last seven days. */
  weekSeconds: number;
  lastActiveAt: string;
}

export interface StudentProgressPage {
  stats: {
    students: number;
    averageProgress: number;
    completedMilestones: number;
    averageSeconds: number;
  };
  items: StudentProgressRow[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface StudentListParams {
  search?: string;
  sort: StudentSort;
  page: number;
  limit: number;
}
