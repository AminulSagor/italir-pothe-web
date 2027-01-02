"use client";

import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { CircleAlert, CircleCheck, ClipboardList, Settings, Sparkles } from "lucide-react";

import LoadState from "@/app/admin/(pages)/play-and-learn/_components/shared/load-state";
import { useDebouncedValue } from "@/app/admin/(pages)/play-and-learn/_hooks/use-debounced-value";
import { useRemoteData } from "@/app/admin/(pages)/play-and-learn/_hooks/use-remote-data";
import ToneBadge from "@/components/UI/badges/tone-badge";
import StatCard from "@/components/UI/cards/stat-card";
import PageHeader from "@/components/UI/headers/page-header";
import { getResultDelay, getSubmissions } from "@/service/cils-exam/submission.service";
import type { SubmissionCounts, SubmissionFilter } from "@/types/cils-exam/submission.type";

import ResultDelayDialog from "./_components/result-delay-dialog";
import SubmissionsTable from "./_components/submissions-table";

const PAGE_SIZE = 10;

const toPercent = (count: number, total: number): string =>
  `${total ? Math.round((count / total) * 1000) / 10 : 0}%`;

const SubmissionStats = ({ stats }: { stats: SubmissionCounts }) => {
  const marked = stats.passed + stats.failed;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Submissions"
        value={String(stats.total)}
        caption="Last 30 days"
        icon={ClipboardList}
        tone="gray"
      />
      <StatCard
        label="Passed"
        value={String(stats.passed)}
        caption={`${toPercent(stats.passed, marked)} pass rate`}
        captionTone="green"
        icon={CircleCheck}
      />
      <StatCard
        label="Failed / Pending"
        value={String(stats.failed + stats.pending)}
        caption={`${stats.pending} pending review`}
        captionTone="red"
        icon={CircleAlert}
        tone="red"
      />
      <StatCard
        label="AI Auto-Graded"
        value={toPercent(marked - stats.overridden, marked)}
        caption={`${toPercent(stats.overridden, marked)} admin overridden`}
        icon={Sparkles}
      />
    </div>
  );
};

export default function CilsSubmissionsPage() {
  const [filter, setFilter] = useState<SubmissionFilter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [delayMinutes, setDelayMinutes] = useState<number | null>(null);
  const debouncedSearch = useDebouncedValue(search.trim());

  const fetchSubmissions = useCallback(
    () =>
      getSubmissions({
        status: filter === "all" ? undefined : filter,
        search: debouncedSearch,
        page,
        limit: PAGE_SIZE,
      }),
    [filter, debouncedSearch, page],
  );
  const { data, error, isLoading, reload } = useRemoteData(fetchSubmissions);

  const openDelay = async () => {
    try {
      setDelayMinutes(await getResultDelay());
    } catch (loadError) {
      toast.error(loadError instanceof Error ? loadError.message : "Something went wrong.");
    }
  };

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
        description="Review automated CILS A2 exam evaluations, monitor pass/fail outcomes, and inspect or override item-level scores."
        actions={
          <button
            type="button"
            aria-label="Result delay settings"
            onClick={openDelay}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE3DD] bg-white text-[#202420] hover:bg-[#F4F7F4]"
          >
            <Settings className="h-4 w-4" />
          </button>
        }
      />

      {data && !error ? (
        <>
          <SubmissionStats stats={data.stats} />
          <SubmissionsTable
            data={data}
            isLoading={isLoading}
            filter={filter}
            search={search}
            onFilterChange={(value) => {
              setFilter(value);
              setPage(1);
            }}
            onSearchChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            onPageChange={setPage}
          />
        </>
      ) : (
        <LoadState error={error} onRetry={reload} />
      )}

      {delayMinutes !== null && (
        <ResultDelayDialog open initialMinutes={delayMinutes} onClose={() => setDelayMinutes(null)} />
      )}
    </div>
  );
}
