import { isPlayLearnSkill } from "@/constant/play-and-learn.constant";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

import { findMilestone } from "./milestone-lookup.util";

export const resolveSkillRoute = (milestoneId: string, skill: string): PlayLearnSkill | null => {
  const lookup = findMilestone(milestoneId);
  if (!lookup?.milestone.configured || !isPlayLearnSkill(skill)) return null;
  return skill;
};
