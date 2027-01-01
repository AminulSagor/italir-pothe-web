"use client";

import { useCallback } from "react";

import { getPlayLearnMap } from "@/service/play-and-learn/play-and-learn.service";

import { findMilestone, type MilestonePlace } from "../_utils/milestone-lookup.util";
import { useRemoteData } from "./use-remote-data";

/** A milestone together with its region, for the badges on every page below the map. */
export const loadMilestonePlace = async (milestoneId: string): Promise<MilestonePlace> => {
  const place = findMilestone(await getPlayLearnMap(), milestoneId);

  if (!place) throw new Error("This milestone was not found.");
  return place;
};

export const useMilestonePlace = (milestoneId: string) =>
  useRemoteData(useCallback(() => loadMilestonePlace(milestoneId), [milestoneId]));
