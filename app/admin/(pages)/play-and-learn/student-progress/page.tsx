"use client";

import { useMemo, useState } from "react";
import { Clock3, Flag, TrendingUp, Users } from "lucide-react";

import StatCard from "@/components/UI/cards/stat-card";
import PageHeader from "@/components/UI/headers/page-header";
import SearchInput from "@/components/UI/inputs/search-input";
import { PLAY_LEARN_ROUTE } from "@/constant/play-and-learn.constant";
import { STUDENT_PROGRESS_ROWS, STUDENT_PROGRESS_STATS } from "@/mock/play-and-learn/student-progress.mock";
import type { StudentSort } from "@/types/play-and-learn/student-progress.type";

import StudentRosterTable from "../_components/students/student-roster-table";

const SORT_OPTIONS: { value: StudentSort; label: string }[] = [
  { value: "progress-desc", label: "Sort: Highest Progress" },
  { value: "progress-asc", label: "Sort: Lowest Progress" },
  { value: "duration-desc", label: "Sort: Most Active Time" },
];

const StudentProgressPage = () => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<StudentSort>("progress-desc");

  const rows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = STUDENT_PROGRESS_ROWS.filter(
      (row) => !normalized || row.name.toLowerCase().includes(normalized) || row.cohort.toLowerCase().includes(normalized),
    );

    return [...filtered].sort((a, b) => {
      if (sort === "progress-asc") return a.progress - b.progress;
      if (sort === "duration-desc") return b.activeMinutes - a.activeMinutes;
      return b.progress - a.progress;
    });
  }, [query, sort]);

  return (
    <div className="space-y-6">
      <PageHeader
        backHref={PLAY_LEARN_ROUTE}
        title="Student Milestone Progress"
        description="Track individual milestone completion, completed chapter counts, and active learning durations across A1–B1 Italian cohorts."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Students" value={String(STUDENT_PROGRESS_STATS.activeStudents)} icon={Users} />
        <StatCard label="Avg. Completion" value={STUDENT_PROGRESS_STATS.avgCompletion} icon={TrendingUp} />
        <StatCard
          label="Completed Milestones"
          value={String(STUDENT_PROGRESS_STATS.completedMilestones)}
          icon={Flag}
        />
        <StatCard
          label="Avg. Active Duration"
          value={STUDENT_PROGRESS_STATS.avgDuration}
          icon={Clock3}
          tone="orange"
        />
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-base font-bold text-[#202420]">Student Roster</h2>
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search learners by name..."
              className="w-64"
            />
          </div>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as StudentSort)}
            className="h-9 rounded-full border border-[#DDE3DD] bg-white px-4 text-xs font-semibold text-[#202420] outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <StudentRosterTable rows={rows} />
      </section>
    </div>
  );
};

export default StudentProgressPage;
