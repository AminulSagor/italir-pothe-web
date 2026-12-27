import type { LucideIcon } from "lucide-react";

export type RegionStatus = "live" | "draft";

export interface PlayLearnMilestone {
  id: string;
  sequence: number;
  title: string;
  description: string;
  items: number;
  configured: boolean;
  icon: LucideIcon;
  iconName: string;
}

export interface PlayLearnRegion {
  id: string;
  order: number;
  theme: string;
  title: string;
  category: string;
  capacity: number;
  status: RegionStatus;
  icon: LucideIcon;
  iconName: string;
  milestones: PlayLearnMilestone[];
}

export type QuickJumpFilter = "all" | "configured" | "unconfigured";
