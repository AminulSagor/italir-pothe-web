"use client";

import Link from "next/link";
import { ArrowRight, CircleAlert, CircleCheck, Hourglass, ListFilter } from "lucide-react";

import InitialsAvatar from "@/components/UI/avatars/initials-avatar";
import ToneBadge from "@/components/UI/badges/tone-badge";
import SearchInput from "@/components/UI/inputs/search-input";
import { getSubmissionDetailRoute } from "@/constant/cils-exam.constant";
import type { SubmissionRow, SubmissionStatus } from "@/types/cils-exam/submission.type";

import { gradingStateMeta, submissionStatusMeta } from "../_utils/submission-status.util";

export type SubmissionFilter = "all" | SubmissionStatus;

interface SubmissionsTableProps {
  rows: SubmissionRow[];
  counts: Record<SubmissionFilter, number>;
  filter: SubmissionFilter;
  search: string;
  onFilterChange: (value: SubmissionFilter) => void;
  onSearchChange: (value: string) => void;
}

const filterButtons: { value: SubmissionFilter; label: string; icon: typeof ListFilter; className: string }[] = [
  { value: "all", label: "All", icon: ListFilter, className: "border-[#2E5A12]" },
  { value: "passed", label: "Passed", icon: CircleCheck, className: "border-[#7CC94A] bg-[#EEF9E4] text-[#2E5A12]" },
  { value: "failed", label: "Failed", icon: CircleAlert, className: "border-[#F5C2BD] bg-[#FDECEA] text-[#B42318]" },
  { value: "pending", label: "Pending Review", icon: Hourglass, className: "border-[#F3D3B5] bg-[#FDF3EA] text-[#B45309]" },
];

const SubmissionsTable = ({
  rows,
  counts,
  filter,
  search,
  onFilterChange,
  onSearchChange,
}: SubmissionsTableProps) => {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF1EE] px-5 py-4">
        <div className="flex flex-wrap gap-2">
          {filterButtons.map((button) => {
            const Icon = button.icon;
            const isActive = filter === button.value;

            return (
              <button
                key={button.value}
                type="button"
                onClick={() => onFilterChange(button.value)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition ${
                  isActive ? "border-[#2E5A12] bg-[#2E5A12] text-white" : button.className
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {button.label} ({counts[button.value]})
              </button>
            );
          })}
        </div>
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search student or exam..."
          className="w-full max-w-xs"
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-[#F7F9F6] text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
            <tr>
              <th className="px-5 py-3">Student Name</th>
              <th className="px-5 py-3">Submission Date</th>
              <th className="px-5 py-3">Total Score</th>
              <th className="px-5 py-3">Pass / Fail Status</th>
              <th className="px-5 py-3">AI Automation</th>
              <th className="px-5 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const status = submissionStatusMeta[row.status];
              const grading = gradingStateMeta[row.grading];

              return (
                <tr key={row.id} className="border-t border-[#EEF1EE]">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <InitialsAvatar initials={row.initials} tone={status.avatar} />
                      <span className="font-semibold text-[#202420]">{row.studentName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <ToneBadge tone="gray" className="normal-case">
                      Attempt {row.attempt}
                    </ToneBadge>
                    <p className="mt-1 text-xs text-[#657069]">{row.submittedAt}</p>
                  </td>
                  <td className="px-5 py-3">
                    <span className="font-bold text-[#202420]">
                      {row.score} / {row.total}
                    </span>
                    <span
                      className={`ml-1 text-[11px] ${
                        row.status === "failed" ? "text-[#B42318]" : "text-[#3F7A12]"
                      }`}
                    >
                      ({row.percentLabel})
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <ToneBadge tone={status.tone}>{status.label}</ToneBadge>
                  </td>
                  <td className="px-5 py-3">
                    <ToneBadge tone={grading.tone} className="normal-case">
                      {grading.label}
                    </ToneBadge>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={getSubmissionDetailRoute(row.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#2E5A12] px-3 py-1.5 text-xs font-bold text-[#2E5A12] hover:bg-[#EEF9E4]"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#657069]">
                  No submissions match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="px-5 py-4 text-xs text-[#657069]">
        Showing {rows.length} of {counts.all} submissions
      </p>
    </section>
  );
};

export default SubmissionsTable;
