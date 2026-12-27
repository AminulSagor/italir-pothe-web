import { DRAFT_REGION, PLAY_LEARN_REGIONS } from "@/mock/play-and-learn/milestone-map.mock";
import type { PlayLearnMilestone, PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";

export interface MilestoneLookup {
  region: PlayLearnRegion;
  milestone: PlayLearnMilestone;
}

export const findRegion = (regionId: string): PlayLearnRegion | undefined =>
  regionId === DRAFT_REGION.id
    ? DRAFT_REGION
    : PLAY_LEARN_REGIONS.find((region) => region.id === regionId);

export const findMilestone = (milestoneId: string): MilestoneLookup | undefined => {
  for (const region of PLAY_LEARN_REGIONS) {
    const milestone = region.milestones.find((item) => item.id === milestoneId);
    if (milestone) return { region, milestone };
  }
  return undefined;
};

export const countConfigured = (region: PlayLearnRegion): number =>
  region.milestones.filter((milestone) => milestone.configured).length;

export const getAreaLabel = (region: PlayLearnRegion): string =>
  `Area ${region.order} · ${region.category}`;

export const getMilestoneLabel = (milestone: PlayLearnMilestone): string =>
  `Milestone ${milestone.sequence} · ${milestone.title}`;
