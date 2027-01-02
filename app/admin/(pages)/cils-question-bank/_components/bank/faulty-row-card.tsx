"use client";

import { useState } from "react";

import { TITLE_COLUMN } from "../../_forms/import-columns";
import type { ImportRow } from "../../_utils/set-import.util";

interface FaultyRowCardProps {
  row: ImportRow;
  disabled: boolean;
  onFix: (cells: Record<string, string>) => void;
}

const FaultyRowCard = ({ row, disabled, onFix }: FaultyRowCardProps) => {
  const [typed, setTyped] = useState<Record<string, string>>({});

  return (
    <div className="rounded-xl border border-[#F3B5B0] bg-[#FDECEA] p-3">
      <p className="text-xs text-[#202420]">
        <span className="mr-2 font-bold text-[#B42318]">Row {row.line}</span>
        {row.cells[TITLE_COLUMN] || "No title"}
      </p>
      <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] font-semibold text-[#B42318]">
        {row.problems.map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </ul>
      <div className="mt-2 space-y-2">
        {row.fixColumns.map((name) => {
          const value = typed[name] ?? row.cells[name];

          return (
            <label key={name} className="block">
              <span className="text-[10px] font-bold uppercase text-[#3A433C]">{name}</span>
              <textarea
                rows={value.length > 80 ? 4 : 1}
                value={value}
                onChange={(event) => setTyped((current) => ({ ...current, [name]: event.target.value }))}
                className="mt-0.5 w-full resize-y rounded-lg border border-[#F3B5B0] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#B42318]"
              />
            </label>
          );
        })}
      </div>
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onFix({ ...row.cells, ...typed })}
          className="h-8 rounded-full bg-[#2E5A12] px-4 text-xs font-bold text-white hover:bg-[#244A0D] disabled:opacity-60"
        >
          Apply Fix
        </button>
      </div>
    </div>
  );
};

export default FaultyRowCard;
