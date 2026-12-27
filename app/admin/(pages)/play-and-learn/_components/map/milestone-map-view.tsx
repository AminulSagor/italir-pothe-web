"use client";

import { useState } from "react";
import Link from "next/link";
import { Archive, CircleCheck, Flag, Layers, MapPlus, Users } from "lucide-react";

import PageHeader from "@/components/UI/headers/page-header";
import StatCard from "@/components/UI/cards/stat-card";
import {
  PLAY_LEARN_NEW_REGION_ROUTE,
  PLAY_LEARN_STUDENTS_ROUTE,
} from "@/constant/play-and-learn.constant";
import { PLAY_LEARN_REGIONS, PLAY_LEARN_TOTAL_ITEMS } from "@/mock/play-and-learn/milestone-map.mock";

import BreadcrumbTrail from "../shared/breadcrumb-trail";
import QuickJumpDialog from "./quick-jump-dialog";
import RegionCard from "./region-card";

const MilestoneMapView = () => {
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);

  const activeMilestones = PLAY_LEARN_REGIONS.flatMap((region) => region.milestones).filter(
    (milestone) => milestone.configured,
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <BreadcrumbTrail items={[{ label: "Play & Learn" }, { label: "Milestone Map" }]} />
        <button
          type="button"
          onClick={() => setQuickJumpOpen(true)}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border-2 border-[#2E5A12] bg-[#C8F5A0] px-3 text-xs font-bold text-[#2E5A12]"
        >
          <CircleCheck className="h-3.5 w-3.5" />
          Quick Jump
        </button>
      </div>

      <PageHeader
        title="Play & Learn — Milestone Map"
        description="Configure Italy Journey Regions and their 2–3 Milestone nodes. Click any Milestone node to open its Skill Editor Hub."
        actions={
          <>
            <Link
              href={PLAY_LEARN_STUDENTS_ROUTE}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DDE3DD] bg-white px-5 text-sm font-semibold text-[#202420] hover:bg-[#F4F7F4]"
            >
              <Users className="h-4 w-4" />
              Student Progress
            </Link>
            <Link
              href={PLAY_LEARN_NEW_REGION_ROUTE}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
            >
              <MapPlus className="h-4 w-4" />
              New Region
            </Link>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Configured Regions"
          value={`${PLAY_LEARN_REGIONS.length} Regions`}
          icon={Layers}
        />
        <StatCard label="Active Milestones" value={`${activeMilestones} Milestones`} icon={Flag} />
        <StatCard
          label="Total Play & Learn Items"
          value={PLAY_LEARN_TOTAL_ITEMS.toLocaleString()}
          icon={Archive}
          tone="orange"
        />
      </div>

      <div className="space-y-4">
        {PLAY_LEARN_REGIONS.map((region) => (
          <RegionCard key={region.id} region={region} />
        ))}
      </div>

      <QuickJumpDialog
        open={quickJumpOpen}
        regions={PLAY_LEARN_REGIONS}
        onClose={() => setQuickJumpOpen(false)}
      />
    </div>
  );
};

export default MilestoneMapView;
