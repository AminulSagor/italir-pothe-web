"use client";

import { useState } from "react";
import { AlertCircle, CircleCheck, Table2 } from "lucide-react";

import FilterChips from "@/components/UI/filters/filter-chips";

import type { CueRow } from "../../_utils/cue-sheet.util";
import { toLetter } from "../../_utils/set-problem.util";

type PreviewFilter = "all" | "valid" | "review";

const CueSheetPreview = ({ rows }: { rows: CueRow[] }) => {
  const [filter, setFilter] = useState<PreviewFilter>("all");
  const validCount = rows.filter((row) => row.problems.length === 0).length;
  const visible = rows.filter(
    (row) => filter === "all" || (filter === "valid") === (row.problems.length === 0),
  );

  return (
    <div className="rounded-2xl border border-[#EEF1EE] bg-[#F7F9F6] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
          <Table2 className="h-4 w-4 text-[#2E5A12]" />
          Imported Rows Preview
        </p>
        <FilterChips<PreviewFilter>
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `All (${rows.length})` },
            { value: "valid", label: `Valid (${validCount})` },
            { value: "review", label: `Needs Review (${rows.length - validCount})` },
          ]}
        />
      </div>
      <div className="mt-3 max-h-[340px] overflow-auto rounded-xl border border-[#E4E9E4] bg-white">
        <table className="w-full min-w-[680px] text-left text-xs">
          <thead className="bg-[#F7F9F6] text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
            <tr>
              <th className="px-3 py-2">Row</th>
              <th className="px-3 py-2">Question</th>
              <th className="px-3 py-2">Timing</th>
              <th className="px-3 py-2">Option Keys</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map(({ line, question, problems }) => {
              const isReview = problems.length > 0;
              const pillClasses = isReview ? "bg-[#FDE2E0] text-[#B42318]" : "bg-[#C8F5A0] text-[#2E5A12]";

              return (
                <tr key={line} className={`border-t border-[#EEF1EE] ${isReview ? "bg-[#FDECEA]" : ""}`}>
                  <td className={`px-3 py-2.5 ${isReview ? "text-[#B42318]" : "text-[#657069]"}`}>{line}</td>
                  <td className="px-3 py-2.5">
                    <p className="font-semibold text-[#202420]">{question.question || "No question text"}</p>
                    {isReview && <p className="text-[11px] text-[#B42318]">{problems.join(" ")}</p>}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5">
                    {question.start || "??"} – {question.end || "??"}
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`mr-1.5 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-bold ${pillClasses}`}>
                      Key: {question.correctIndex === null ? "Missing" : toLetter(question.correctIndex)}
                    </span>
                    <span className="text-[#3A433C]">
                      {question.options.map((option, index) => `${toLetter(index)}: ${option || "–"}`).join(" · ")}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <span
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold ${pillClasses}`}
                    >
                      {isReview ? <AlertCircle className="h-3 w-3" /> : <CircleCheck className="h-3 w-3" />}
                      {isReview ? "Needs Review" : "Mapped"}
                    </span>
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

export default CueSheetPreview;
