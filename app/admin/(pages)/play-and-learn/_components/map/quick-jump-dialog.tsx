"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Lock, MapPlus, X } from "lucide-react";

import Dialog from "@/components/UI/dialogs/dialog";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import {
  getNewMilestoneRoute,
  getRegionConfigRoute,
  getSkillHubRoute,
  PLAY_LEARN_NEW_REGION_ROUTE,
} from "@/constant/play-and-learn.constant";
import type { PlayLearnRegion, QuickJumpFilter } from "@/types/play-and-learn/milestone-map.type";

import { getReservedNumbers } from "../../_utils/milestone-lookup.util";
import MapIcon from "../shared/map-icon";
import PlayBadge from "../shared/play-badge";
import { PillButton, PillLink } from "../shared/pill-button";

interface QuickJumpDialogProps {
  regions: PlayLearnRegion[];
  onClose: () => void;
}

const CARD_CLASSES = "flex items-center gap-2 rounded-2xl border p-2.5 hover:border-[#1E4F00] hover:bg-[#EAFCE0]";

const QuickJumpDialog = ({ regions, onClose }: QuickJumpDialogProps) => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<QuickJumpFilter>("all");

  const configuredCount = regions.reduce((sum, region) => sum + region.milestones.length, 0);
  const reservedCount = regions.reduce((sum, region) => sum + getReservedNumbers(region).length, 0);
  const totalCount = configuredCount + reservedCount;
  const search = query.trim().toLowerCase();

  const visibleRegions = regions
    .map((region) => {
      const regionMatches = region.title.toLowerCase().includes(search);

      return {
        region,
        milestones:
          filter === "unconfigured"
            ? []
            : region.milestones.filter(
                (milestone) =>
                  regionMatches ||
                  milestone.title.toLowerCase().includes(search) ||
                  String(milestone.questionCount).includes(search),
              ),
        reserved: filter === "configured" || !regionMatches ? [] : getReservedNumbers(region),
      };
    })
    .filter(({ milestones, reserved }) => milestones.length + reserved.length > 0);

  const shownCount = visibleRegions.reduce(
    (sum, { milestones, reserved }) => sum + milestones.length + reserved.length,
    0,
  );

  return (
    <Dialog open onClose={onClose} size="xl">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#1E4F00] bg-[#84FB42] text-[#1E4F00]">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#1A1C1C]">Quick Jump — Regions & Milestones</h2>
            <p className="text-xs text-[#41493B]">
              Jump directly to any region configuration, Skill Editor Hub, or reserved milestone slot.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7DCD0] hover:bg-[#F3F4F3]"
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
            { value: "all", label: `All (${totalCount})` },
            { value: "configured", label: `Configured (${configuredCount})` },
            { value: "unconfigured", label: `Unconfigured (${reservedCount})` },
          ]}
        />
      </div>

      <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto">
        {visibleRegions.map(({ region, milestones, reserved }) => (
          <div key={region.id} className="rounded-3xl border border-[#D7DCD0] bg-[#FAFBFA] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-2 text-sm font-bold text-[#1A1C1C]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#874E00] text-white">
                  <MapIcon name={region.iconName} className="h-4 w-4" />
                </span>
                <span className="truncate">
                  Region {region.position} · {region.title}
                </span>
                <PlayBadge tone={region.milestones.length === region.capacity ? "lime" : "orange"}>
                  {region.milestones.length} / {region.capacity} Configured
                </PlayBadge>
              </span>
              <Link
                href={getRegionConfigRoute(region.id)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#1E4F00] hover:underline"
              >
                Configure Region
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {milestones.map((milestone) => (
                <Link
                  key={milestone.id}
                  href={getSkillHubRoute(milestone.id)}
                  className={`${CARD_CLASSES} border-[#D7DCD0] bg-white`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ADF683] text-[#1E4F00]">
                    <MapIcon name={milestone.iconName} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-[#1A1C1C]">
                      {milestone.number} · {milestone.title}
                    </span>
                    <span className="block text-[11px] text-[#41493B]">{milestone.questionCount} items</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#41493B]" />
                </Link>
              ))}
              {reserved.map((number) => (
                <Link
                  key={number}
                  href={getNewMilestoneRoute(region.id)}
                  className={`${CARD_CLASSES} border-dashed border-[#C1C9B6]`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EBECE9] text-[#717A69]">
                    <Lock className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-[#1A1C1C]">{number} · Unconfigured</span>
                    <span className="block text-[11px] text-[#41493B]">Awaiting setup</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#1E4F00]">Configure</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        {visibleRegions.length === 0 && (
          <p className="py-8 text-center text-sm text-[#41493B]">No regions or milestones match.</p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D7DCD0] pt-4">
        <span className="text-xs text-[#41493B]">
          Showing {shownCount} of {totalCount} milestones across {regions.length} regions
        </span>
        <div className="flex items-center gap-2">
          <PillLink tone="light" size="sm" href={PLAY_LEARN_NEW_REGION_ROUTE}>
            <MapPlus className="h-3.5 w-3.5" />
            New Region
          </PillLink>
          <PillButton size="sm" onClick={onClose}>
            Done
          </PillButton>
        </div>
      </div>
    </Dialog>
  );
};

export default QuickJumpDialog;
