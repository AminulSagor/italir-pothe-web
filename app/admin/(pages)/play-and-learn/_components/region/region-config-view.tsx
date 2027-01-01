"use client";

import { useCallback } from "react";

import { getPlayLearnMap } from "@/service/play-and-learn/play-and-learn.service";

import { useRemoteData } from "../../_hooks/use-remote-data";
import LoadState from "../shared/load-state";
import RegionFormView from "./region-form-view";

interface RegionConfigViewProps {
  regionId: string;
}

const RegionConfigView = ({ regionId }: RegionConfigViewProps) => {
  const {
    data: region,
    error,
    reload,
  } = useRemoteData(
    useCallback(async () => {
      const found = (await getPlayLearnMap()).find((item) => item.id === regionId);

      if (!found) throw new Error("This region was not found.");
      return found;
    }, [regionId]),
  );

  return region ? <RegionFormView region={region} /> : <LoadState error={error} onRetry={reload} />;
};

export default RegionConfigView;
