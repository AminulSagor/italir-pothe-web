"use client";

import { useCallback, useState } from "react";
import { Clock3, Flag, TrendingUp, Users } from "lucide-react";

import PageHeader from "@/components/UI/headers/page-header";
import SearchInput from "@/components/UI/inputs/search-input";
import { PLAY_LEARN_ROUTE } from "@/constant/play-and-learn.constant";
import { getStudentProgress } from "@/service/play-and-learn/play-and-learn.service";
import type { StudentSort } from "@/types/play-and-learn/student-progress.type";

import LoadState from "../_components/shared/load-state";
import PlayStatCard from "../_components/shared/play-stat-card";
import TablePager from "../_components/shared/table-pager";
import StudentRosterTable from "../_components/students/student-roster-table";
import { useDebouncedValue } from "../_hooks/use-debounced-value";
import { useRemoteData } from "../_hooks/use-remote-data";
import { formatDuration } from "../_utils/activity-time.util";

const PAGE_SIZE = 10;

const SORT_OPTIONS: { value: StudentSort; label: string }[] = [
  { value: "progress-desc", label: "Sort: Highest Progress" },
  { value: "progress-asc", label: "Sort: Lowest Progress" },
  { value: "duration-desc", label: "Sort: Most Active Time" },
];

const StudentProgressPage = () => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<StudentSort>("progress-desc");
  const [page, setPage] = useState(1);
  const search = useDebouncedValue(query.trim());

  const { data, error, isLoading, reload } = useRemoteData(
    useCallback(() => getStudentProgress({ search, sort, page, limit: PAGE_SIZE }), [search, sort, page]),
  );

  if (!data) return <LoadState error={error} onRetry={reload} />;

  const { stats, items, pagination } = data;

  return (
    <div className="space-y-6">
      <PageHeader
        backHref={PLAY_LEARN_ROUTE}
        title="Student Milestone Progress"
        description="Track milestone completion and active learning time of everyone who has started Play & Learn."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <PlayStatCard label="Active Students" value={String(stats.students)} icon={Users} />
        <PlayStatCard label="Avg. Completion" value={`${stats.averageProgress}%`} icon={TrendingUp} tone="lime" />
        <PlayStatCard label="Completed Milestones" value={String(stats.completedMilestones)} icon={Flag} tone="lime" />
        <PlayStatCard
          label="Avg. Active Duration"
          value={formatDuration(stats.averageSeconds)}
          icon={Clock3}
          tone="orange"
        />
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#D7DCD0] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-lg font-bold text-[#1A1C1C]">Student Roster</h2>
            <SearchInput
              value={query}
              onChange={(value) => {
                setQuery(value.slice(0, 120));
                setPage(1);
              }}
              placeholder="Search learners by name..."
              className="w-64"
            />
          </div>
          <select
            aria-label="Sort learners"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as StudentSort);
              setPage(1);
            }}
            className="h-10 rounded-full border border-[#D7DCD0] bg-white px-4 text-xs font-bold text-[#1A1C1C] outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        {error ? (
          <LoadState error={error} onRetry={reload} />
        ) : (
          <div className={isLoading ? "opacity-60" : ""}>
            <StudentRosterTable rows={items} />
            <TablePager {...pagination} onPageChange={setPage} />
          </div>
        )}
      </section>
    </div>
  );
};

export default StudentProgressPage;
