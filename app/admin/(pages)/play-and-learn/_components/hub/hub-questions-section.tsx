"use client";

import { useCallback, useState } from "react";

import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import { PLAY_LEARN_SKILL_META, PLAY_LEARN_SKILLS } from "@/constant/play-and-learn.constant";
import { getMilestoneQuestions } from "@/service/play-and-learn/play-and-learn.service";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

import { useDebouncedValue } from "../../_hooks/use-debounced-value";
import { useRemoteData } from "../../_hooks/use-remote-data";
import LoadState from "../shared/load-state";
import TablePager from "../shared/table-pager";
import HubQuestionsTable from "./hub-questions-table";

const PAGE_SIZE = 8;

interface HubQuestionsSectionProps {
  milestoneId: string;
}

const HubQuestionsSection = ({ milestoneId }: HubQuestionsSectionProps) => {
  const [query, setQuery] = useState("");
  const [skill, setSkill] = useState<"all" | PlayLearnSkill>("all");
  const [page, setPage] = useState(1);
  const search = useDebouncedValue(query.trim());

  const { data, error, isLoading, reload } = useRemoteData(
    useCallback(
      () =>
        getMilestoneQuestions(milestoneId, {
          search,
          skill: skill === "all" ? undefined : skill,
          page,
          limit: PAGE_SIZE,
        }),
      [milestoneId, search, skill, page],
    ),
  );

  return (
    <section className="overflow-hidden rounded-3xl border border-[#D7DCD0] bg-white">
      <div className="border-b border-[#D7DCD0] px-5 py-4">
        <h2 className="text-lg font-bold text-[#1A1C1C]">Question Bank Items</h2>
        <p className="text-xs text-[#41493B]">
          Showing <span className="font-bold">{data?.pagination.total ?? 0}</span> matching items across all skills.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <SearchInput
          value={query}
          onChange={(value) => {
            setQuery(value.slice(0, 120));
            setPage(1);
          }}
          placeholder="Search prompts, formats, or Italian phrases..."
          className="min-w-[260px] flex-1"
        />
        <FilterChips
          value={skill}
          onChange={(value) => {
            setSkill(value);
            setPage(1);
          }}
          options={[
            { value: "all", label: "All" },
            ...PLAY_LEARN_SKILLS.map((item) => ({ value: item, label: PLAY_LEARN_SKILL_META[item].label })),
          ]}
        />
      </div>
      {!data || error ? (
        <LoadState error={error} onRetry={reload} />
      ) : (
        <div className={isLoading ? "opacity-60" : ""}>
          <HubQuestionsTable
            milestoneId={milestoneId}
            rows={data.items}
            offset={(data.pagination.page - 1) * PAGE_SIZE}
          />
          <TablePager {...data.pagination} onPageChange={setPage} />
        </div>
      )}
    </section>
  );
};

export default HubQuestionsSection;
