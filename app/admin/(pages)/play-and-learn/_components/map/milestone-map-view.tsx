"use client";

import { useState } from "react";
import { Archive, Compass, Flag, Layers, MapPlus } from "lucide-react";

import SearchInput from "@/components/UI/inputs/search-input";
import { PLAY_LEARN_NEW_REGION_ROUTE } from "@/constant/play-and-learn.constant";
import { getPlayLearnMap } from "@/service/play-and-learn/play-and-learn.service";

import { useRemoteData } from "../../_hooks/use-remote-data";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import LoadState from "../shared/load-state";
import { PillButton, PillLink } from "../shared/pill-button";
import PlayStatCard from "../shared/play-stat-card";
import QuickJumpDialog from "./quick-jump-dialog";
import RegionCard from "./region-card";

const MilestoneMapView = () => {
  const { data: regions, error, reload } = useRemoteData(getPlayLearnMap);
  const [query, setQuery] = useState("");
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);

  const milestones = regions?.flatMap((region) => region.milestones) ?? [];
  const totalItems = milestones.reduce((sum, milestone) => sum + milestone.questionCount, 0);
  const search = query.trim().toLowerCase();
  const visibleRegions = regions?.filter((region) =>
    [region.title, region.category, ...region.milestones.map((milestone) => milestone.title)].some((text) =>
      text.toLowerCase().includes(search),
    ),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <BreadcrumbTrail items={[{ label: "Play & Learn" }, { label: "Milestone Map" }]} />
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search regions or maps..."
          className="w-full sm:w-60"
        />
        <PillButton tone="light" size="sm" disabled={!regions} onClick={() => setQuickJumpOpen(true)}>
          <Compass className="h-4 w-4 text-[#1E4F00]" />
          Quick Jump
        </PillButton>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-[280px] flex-1">
          <h1 className="text-2xl font-bold text-[#1A1C1C] md:text-3xl">Play & Learn — Milestone Map</h1>
          <p className="mt-1 max-w-2xl text-sm text-[#41493B]">
            Configure Italy Journey Regions and their 2–3 Milestone nodes. Click any Milestone node to open its Skill
            Editor Hub.
          </p>
        </div>
        <PillLink href={PLAY_LEARN_NEW_REGION_ROUTE}>
          <MapPlus className="h-4 w-4" />
          New Region
        </PillLink>
      </div>

      {!regions || !visibleRegions ? (
        <LoadState error={error} onRetry={reload} />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <PlayStatCard label="Configured Regions" value={`${regions.length} Regions`} icon={Layers} tone="lime" />
            <PlayStatCard label="Active Milestones" value={`${milestones.length} Milestones`} icon={Flag} />
            <PlayStatCard
              label="Total Play & Learn Items"
              value={totalItems.toLocaleString("en-US")}
              icon={Archive}
              tone="orange"
            />
          </div>

          <div className="space-y-6">
            {visibleRegions.map((region) => (
              <RegionCard key={region.id} region={region} />
            ))}
            {visibleRegions.length === 0 && (
              <p className="rounded-3xl border border-dashed border-[#C1C9B6] bg-white py-14 text-center text-sm text-[#41493B]">
                {regions.length === 0 ? "No region yet. Create the first one." : "No region or milestone matches."}
              </p>
            )}
          </div>

          {quickJumpOpen && <QuickJumpDialog regions={regions} onClose={() => setQuickJumpOpen(false)} />}
        </>
      )}
    </div>
  );
};

export default MilestoneMapView;
