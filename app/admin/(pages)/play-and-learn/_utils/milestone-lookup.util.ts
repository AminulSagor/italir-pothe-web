import type { PlayLearnMilestone, PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";

export interface MilestonePlace {
  region: PlayLearnRegion;
  milestone: PlayLearnMilestone;
}

export const findMilestone = (regions: PlayLearnRegion[], milestoneId: string): MilestonePlace | undefined => {
  for (const region of regions) {
    const milestone = region.milestones.find((item) => item.id === milestoneId);
    if (milestone) return { region, milestone };
  }
  return undefined;
};

/** Numbers of the places of a region that have no milestone yet. */
export const getReservedNumbers = (region: PlayLearnRegion): number[] =>
  Array.from(
    { length: Math.max(0, region.capacity - region.milestones.length) },
    (_, index) => region.firstNumber + region.milestones.length + index,
  );

export const getAreaLabel = (region: PlayLearnRegion): string => `Area ${region.position} · ${region.category}`;

export const getMilestoneLabel = (milestone: PlayLearnMilestone): string =>
  `Milestone ${milestone.number} · ${milestone.title}`;
