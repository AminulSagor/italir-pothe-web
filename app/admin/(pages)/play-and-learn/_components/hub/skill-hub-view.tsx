"use client";

import { useMemo, useState } from "react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import PaginationBar from "@/components/UI/tables/pagination-bar";
import { PLAY_LEARN_ROUTE, PLAY_LEARN_SKILL_META, PLAY_LEARN_SKILLS } from "@/constant/play-and-learn.constant";
import { HUB_QUESTIONS, SKILL_SUMMARIES } from "@/mock/play-and-learn/skill-bank.mock";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

import { usePaginated } from "../../_hooks/use-paginated";
import { findMilestone, getAreaLabel, getMilestoneLabel } from "../../_utils/milestone-lookup.util";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import HubQuestionsTable from "./hub-questions-table";
import SkillSummaryGrid from "./skill-summary-grid";

interface SkillHubViewProps {
  milestoneId: string;
}

type HubFilter = "all" | PlayLearnSkill;

const SkillHubView = ({ milestoneId }: SkillHubViewProps) => {
  const lookup = findMilestone(milestoneId);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<HubFilter>("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return HUB_QUESTIONS.filter(
      (row) =>
        (filter === "all" || row.skill === filter) &&
        (!normalized || row.prompt.toLowerCase().includes(normalized) || row.format.toLowerCase().includes(normalized)),
    );
  }, [query, filter]);

  const { page, setPage, totalPages, pageItems, start, summary } = usePaginated(filtered, 8);

  if (!lookup) return null;

  const { region, milestone } = lookup;
  const totalItems = SKILL_SUMMARIES.reduce((sum, item) => sum + item.questions, 0);

  return (
    <div className="space-y-6">
      <BreadcrumbTrail items={[{ label: "Milestone Map", href: PLAY_LEARN_ROUTE }, { label: "Skill Editor Hub" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={PLAY_LEARN_ROUTE} label="Map" />
        <ContextBadges area={getAreaLabel(region)} milestone={getMilestoneLabel(milestone)} />
      </div>

      <div>
        <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-[#202420] md:text-3xl">
          {milestone.title} — Skill Question Bank
          <ToneBadge tone="gray">{totalItems} total items</ToneBadge>
        </h1>
        <p className="mt-1 text-sm text-[#657069]">
          Search, filter, and manage Play & Learn questions across Listening, Reading, Writing, and Speaking modules.
        </p>
      </div>

      <SkillSummaryGrid milestoneId={milestoneId} summaries={SKILL_SUMMARIES} />

      <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
        <div className="px-5 pt-5">
          <h2 className="text-base font-bold text-[#202420]">Question Bank Items</h2>
          <p className="text-xs text-[#657069]">Showing {filtered.length} matching items across all skills.</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search prompts, formats, or Italian phrases..."
            className="min-w-[260px] flex-1"
          />
          <FilterChips
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setPage(1);
            }}
            options={[
              { value: "all", label: "All" },
              ...PLAY_LEARN_SKILLS.map((skill) => ({ value: skill, label: PLAY_LEARN_SKILL_META[skill].label })),
            ]}
          />
        </div>
        <HubQuestionsTable milestoneId={milestoneId} rows={pageItems} offset={start} />
        <PaginationBar page={page} totalPages={totalPages} summary={summary} onPageChange={setPage} />
      </section>
    </div>
  );
};

export default SkillHubView;
