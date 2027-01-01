"use client";

import { useCallback } from "react";

import { getPlayLearnMap } from "@/service/play-and-learn/play-and-learn.service";

import { useRemoteData } from "../../_hooks/use-remote-data";
import LoadState from "../shared/load-state";
import MilestoneFormView from "./milestone-form-view";

type MilestoneConfigViewProps = { regionId: string; milestoneId?: never } | { milestoneId: string; regionId?: never };

/** Opens one milestone, or the next empty place of a region. */
const MilestoneConfigView = ({ regionId, milestoneId }: MilestoneConfigViewProps) => {
  const {
    data: region,
    error,
    reload,
  } = useRemoteData(
    useCallback(async () => {
      const found = (await getPlayLearnMap()).find((item) =>
        regionId ? item.id === regionId : item.milestones.some((milestone) => milestone.id === milestoneId),
      );

      if (!found) throw new Error(regionId ? "This region was not found." : "This milestone was not found.");
      return found;
    }, [regionId, milestoneId]),
  );

  return region && !error ? (
    <MilestoneFormView region={region} milestoneId={milestoneId} onSaved={reload} />
  ) : (
    <LoadState error={error} onRetry={reload} />
  );
};

export default MilestoneConfigView;
