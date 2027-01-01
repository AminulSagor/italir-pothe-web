"use client";

import { useCallback } from "react";

import { PLAY_LEARN_ROUTE } from "@/constant/play-and-learn.constant";
import { getMilestoneHub } from "@/service/play-and-learn/play-and-learn.service";

import { useMilestonePlace } from "../../_hooks/use-milestone-place";
import { useRemoteData } from "../../_hooks/use-remote-data";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import LoadState from "../shared/load-state";
import PlayBadge from "../shared/play-badge";
import HubQuestionsSection from "./hub-questions-section";
import SkillSummaryGrid from "./skill-summary-grid";

interface SkillHubViewProps {
  milestoneId: string;
}

const SkillHubView = ({ milestoneId }: SkillHubViewProps) => {
  const place = useMilestonePlace(milestoneId);
  const hub = useRemoteData(useCallback(() => getMilestoneHub(milestoneId), [milestoneId]));

  if (!place.data || !hub.data) {
    return (
      <LoadState
        error={place.error ?? hub.error}
        onRetry={() => {
          void place.reload();
          void hub.reload();
        }}
      />
    );
  }

  const { skills } = hub.data;
  const totalItems = skills.reduce((sum, skill) => sum + skill.questionCount, 0);

  return (
    <div className="space-y-6">
      <BreadcrumbTrail items={[{ label: "Milestone Map", href: PLAY_LEARN_ROUTE }, { label: "Skill Editor Hub" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={PLAY_LEARN_ROUTE} label="Map" />
        <ContextBadges place={place.data} />
      </div>

      <div>
        <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-[#1A1C1C] md:text-3xl">
          {place.data.milestone.title} — Skill Question Bank
          <PlayBadge tone="gray">{totalItems} total items</PlayBadge>
        </h1>
        <p className="mt-1 text-sm text-[#41493B]">
          Search, filter, and manage Play & Learn questions across Listening, Reading, Writing, and Speaking modules.
        </p>
      </div>

      <SkillSummaryGrid milestoneId={milestoneId} summaries={skills} />
      <HubQuestionsSection milestoneId={milestoneId} />
    </div>
  );
};

export default SkillHubView;
