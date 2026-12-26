"use client";

import { useMemo, useState } from "react";
import { CircleAlert, CircleCheck, ClipboardList, Settings, Sparkles } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import StatCard, { StatTone } from "@/components/UI/cards/stat-card";
import PageHeader from "@/components/UI/headers/page-header";
import {
  resultDelayMinutesMock,
  submissionRowsMock,
  submissionStatsMock,
} from "@/mock/cils-exam/submissions.mock";

import ResultDelayDialog from "./_components/result-delay-dialog";
import SubmissionsTable, { SubmissionFilter } from "./_components/submissions-table";

const statVisuals: Record<string, { icon: typeof ClipboardList; tone: StatTone; caption: "muted" | "green" | "red" }> = {
  total: { icon: ClipboardList, tone: "gray", caption: "muted" },
  passed: { icon: CircleCheck, tone: "lime", caption: "green" },
  failed: { icon: CircleAlert, tone: "red", caption: "red" },
  auto: { icon: Sparkles, tone: "lime", caption: "muted" },
};

export default function CilsSubmissionsPage() {
  const [filter, setFilter] = useState<SubmissionFilter>("all");
  const [search, setSearch] = useState("");
  const [isDelayOpen, setIsDelayOpen] = useState(false);
  const [delayMinutes, setDelayMinutes] = useState(resultDelayMinutesMock);

  const counts = useMemo<Record<SubmissionFilter, number>>(
    () => ({
      all: submissionRowsMock.length,
      passed: submissionRowsMock.filter((row) => row.status === "passed").length,
      failed: submissionRowsMock.filter((row) => row.status === "failed").length,
      pending: submissionRowsMock.filter((row) => row.status === "pending").length,
    }),
    [],
  );

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return submissionRowsMock.filter(
      (row) =>
        (filter === "all" || row.status === filter) &&
        (!query || `${row.studentName} ${row.id}`.toLowerCase().includes(query)),
    );
  }, [filter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-[#657069]">
          Academy <span className="mx-1">›</span>
          <span className="font-semibold text-[#2E5A12]">CILS Exam Submissions</span>
        </p>
        <ToneBadge tone="lime" icon={<span className="h-1.5 w-1.5 rounded-full bg-[#2E5A12]" />}>
          AI Grader Active
        </ToneBadge>
      </div>

      <PageHeader
        title="CILS Exam Submissions"
        description="Review automated CILS A2–B2 exam evaluations, monitor pass/fail outcomes, and inspect or override item-level scores."
        actions={
          <button
            type="button"
            aria-label="Result delay settings"
            onClick={() => setIsDelayOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE3DD] bg-white text-[#202420] hover:bg-[#F4F7F4]"
          >
            <Settings className="h-4 w-4" />
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {submissionStatsMock.map((stat) => {
          const visual = statVisuals[stat.id] ?? statVisuals.total;

          return (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              caption={stat.caption}
              captionTone={visual.caption}
              icon={visual.icon}
              tone={visual.tone}
            />
          );
        })}
      </div>

      <SubmissionsTable
        rows={rows}
        counts={counts}
        filter={filter}
        search={search}
        onFilterChange={setFilter}
        onSearchChange={setSearch}
      />

      {isDelayOpen && (
        <ResultDelayDialog
          open
          initialMinutes={delayMinutes}
          onClose={() => setIsDelayOpen(false)}
          onSave={(minutes) => {
            setDelayMinutes(minutes);
            setIsDelayOpen(false);
          }}
        />
      )}
    </div>
  );
}
