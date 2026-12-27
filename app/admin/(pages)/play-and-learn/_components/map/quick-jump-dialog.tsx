"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Lock, Map, X } from "lucide-react";

import Dialog from "@/components/UI/dialogs/dialog";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import {
  getMilestoneConfigRoute,
  getRegionConfigRoute,
  getSkillHubRoute,
  PLAY_LEARN_DEFAULT_MILESTONE_ID,
  PLAY_LEARN_NEW_REGION_ROUTE,
} from "@/constant/play-and-learn.constant";
import type { PlayLearnRegion, QuickJumpFilter } from "@/types/play-and-learn/milestone-map.type";

import { countConfigured } from "../../_utils/milestone-lookup.util";

interface QuickJumpDialogProps {
  open: boolean;
  regions: PlayLearnRegion[];
  onClose: () => void;
}

const QuickJumpDialog = ({ open, regions, onClose }: QuickJumpDialogProps) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<QuickJumpFilter>("all");

  const allMilestones = regions.flatMap((region) => region.milestones);
  const configuredCount = allMilestones.filter((milestone) => milestone.configured).length;

  const visibleRegions = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return regions
      .map((region) => ({
        ...region,
        milestones: region.milestones.filter((milestone) => {
          const matchesFilter =
            filter === "all" || (filter === "configured" ? milestone.configured : !milestone.configured);
          const matchesQuery =
            !normalized ||
            milestone.title.toLowerCase().includes(normalized) ||
            region.title.toLowerCase().includes(normalized) ||
            String(milestone.items).includes(normalized);
          return matchesFilter && matchesQuery;
        }),
      }))
      .filter((region) => region.milestones.length > 0);
  }, [regions, query, filter]);

  const shownCount = visibleRegions.reduce((sum, region) => sum + region.milestones.length, 0);

  return (
    <Dialog open={open} onClose={onClose} size="xl">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#2E5A12] bg-[#C8F5A0] text-[#2E5A12]">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#202420]">Quick Jump — Regions & Milestones</h2>
            <p className="text-xs text-[#657069]">
              Jump directly to any region configuration, Skill Editor Hub, or reserved milestone slot.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE3DD] hover:bg-[#F4F7F4]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search regions, milestones, or item counts..."
          className="min-w-[240px] flex-1"
        />
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `All (${allMilestones.length})` },
            { value: "configured", label: `Configured (${configuredCount})` },
            { value: "unconfigured", label: `Unconfigured (${allMilestones.length - configuredCount})` },
          ]}
        />
      </div>

      <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto">
        {visibleRegions.map((region) => {
          const RegionIcon = region.icon;
          const configured = countConfigured(region);
          const isComplete = configured === region.milestones.length;

          return (
            <div key={region.id} className="rounded-2xl border border-[#E4E9E4] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-bold text-[#202420]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#7A4A1E] text-white">
                    <RegionIcon className="h-3.5 w-3.5" />
                  </span>
                  Region {region.order} · {region.title}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      isComplete ? "bg-[#FDE2CC] text-[#B45309]" : "bg-[#C8F5A0] text-[#2E5A12]"
                    }`}
                  >
                    {configured} / {region.capacity} Configured
                  </span>
                </span>
                <Link
                  href={getRegionConfigRoute(region.id)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2E5A12] hover:underline"
                >
                  Configure Region
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {region.milestones.map((milestone) => {
                  const Icon = milestone.configured ? milestone.icon : Lock;
                  const isCurrent = milestone.id === PLAY_LEARN_DEFAULT_MILESTONE_ID;

                  return (
                    <Link
                      key={milestone.id}
                      href={
                        milestone.configured
                          ? getSkillHubRoute(milestone.id)
                          : getMilestoneConfigRoute(milestone.id)
                      }
                      className={`flex items-center gap-2 rounded-xl border p-2 hover:border-[#2E5A12] ${
                        isCurrent ? "border-[#2E5A12] bg-[#EEFBE3]" : "border-[#E4E9E4] bg-white"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                          milestone.configured
                            ? isCurrent
                              ? "bg-[#2E5A12] text-[#B5F27A]"
                              : "bg-[#C8F5A0] text-[#2E5A12]"
                            : "bg-[#F1F3F1] text-[#9AA39C]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] font-bold text-[#202420]">
                          {milestone.sequence} · {milestone.title}
                        </span>
                        <span className="block text-[10px] text-[#657069]">
                          {milestone.configured ? `${milestone.items} items` : "Awaiting setup"}
                        </span>
                      </span>
                      {milestone.configured ? (
                        <ArrowRight className="h-3.5 w-3.5 text-[#657069]" />
                      ) : (
                        <span className="text-[10px] font-bold text-[#2E5A12]">Configure</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
        {visibleRegions.length === 0 && (
          <p className="py-8 text-center text-sm text-[#657069]">No regions or milestones match.</p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1EE] pt-4">
        <span className="text-[11px] text-[#657069]">
          Showing {shownCount} of {allMilestones.length} milestones across {regions.length} regions
        </span>
        <div className="flex items-center gap-2">
          <Link
            href={PLAY_LEARN_NEW_REGION_ROUTE}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DDE3DD] px-4 text-xs font-bold text-[#202420] hover:bg-[#F4F7F4]"
          >
            <Map className="h-3.5 w-3.5" />
            New Region
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-full bg-[#2E5A12] px-5 text-xs font-bold text-white hover:bg-[#244A0D]"
          >
            Done
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default QuickJumpDialog;
