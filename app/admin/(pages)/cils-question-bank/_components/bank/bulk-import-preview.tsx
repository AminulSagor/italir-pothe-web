"use client";

import { useState } from "react";
import { AlertCircle, CircleCheck, Table2 } from "lucide-react";

import FilterChips from "@/components/UI/filters/filter-chips";
import type { BulkImportRow, BulkImportRowStatus } from "@/types/cils-exam/question-bank.type";

type PreviewFilter = "all" | BulkImportRowStatus;

interface BulkImportPreviewProps {
  rows: BulkImportRow[];
}

const BulkImportPreview = ({ rows }: BulkImportPreviewProps) => {
  const [filter, setFilter] = useState<PreviewFilter>("all");
  const validCount = rows.filter((row) => row.status === "mapped").length;
  const visible = rows.filter((row) => filter === "all" || row.status === filter);

  return (
    <div className="rounded-2xl border border-[#EEF1EE] bg-[#F7F9F6] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
          <Table2 className="h-4 w-4 text-[#2E5A12]" />
          Imported Rows Preview
        </p>
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `All (${rows.length})` },
            { value: "mapped", label: `Valid (${validCount})` },
            { value: "review", label: `Needs Review (${rows.length - validCount})` },
          ]}
        />
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-[#E4E9E4] bg-white">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead className="bg-[#F7F9F6] text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
            <tr>
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Item</th>
              <th className="px-3 py-2">Timing / Part</th>
              <th className="px-3 py-2">Keys</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row, index) => {
              const isReview = row.status === "review";

              return (
                <tr
                  key={row.id}
                  className={`border-t border-[#EEF1EE] ${isReview ? "bg-[#FDECEA]" : ""}`}
                >
                  <td className={`px-3 py-2.5 ${isReview ? "text-[#B42318]" : "text-[#657069]"}`}>
                    {index + 1}
                  </td>
                  <td className="px-3 py-2.5">
                    <p className="font-semibold text-[#202420]">{row.title}</p>
                    <p className="text-[11px] text-[#657069]">{row.subtitle}</p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isReview ? "bg-[#FDE2E0] text-[#B42318]" : "bg-[#EEF0EE] text-[#3A433C]"
                      }`}
                    >
                      {row.timing}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        isReview ? "bg-[#FDE2E0] text-[#B42318]" : "bg-[#C8F5A0] text-[#2E5A12]"
                      }`}
                    >
                      Key: {row.keyLabel}
                    </span>
                    <span className="text-[#3A433C]">{row.detail}</span>
                  </td>
                  <td className="px-3 py-2.5">
                    {isReview ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDE2E0] px-2 py-0.5 text-[10px] font-bold text-[#B42318]">
                        <AlertCircle className="h-3 w-3" />
                        Needs Review
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#B5F27A] px-2 py-0.5 text-[10px] font-bold text-[#1F3D0C]">
                        <CircleCheck className="h-3 w-3" />
                        Mapped
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BulkImportPreview;
