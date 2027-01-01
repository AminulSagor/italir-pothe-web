export type PlayLearnVisibility = "live" | "draft";

export interface PlayLearnMilestone {
  id: string;
  number: number;
  title: string;
  description: string;
  iconName: string;
  status: PlayLearnVisibility;
  questionCount: number;
  /** How many of the four skills students can already get. */
  publishedSkills: number;
  visibleToStudents: boolean;
}

export interface PlayLearnRegion {
  id: string;
  position: number;
  title: string;
  category: string;
  iconName: string;
  capacity: number;
  status: PlayLearnVisibility;
  /** Number of its first milestone place on the whole map. */
  firstNumber: number;
  milestones: PlayLearnMilestone[];
}

export type QuickJumpFilter = "all" | "configured" | "unconfigured";
