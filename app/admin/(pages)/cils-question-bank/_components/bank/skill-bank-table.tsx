"use client";

import Link from "next/link";
import { CircleCheck, SlidersHorizontal, Trash2 } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import PaginationBar from "@/components/UI/tables/pagination-bar";
import { getSkillEditorRoute } from "@/constant/cils-exam.constant";
import type { SkillBankConfig, SkillBankRow } from "@/types/cils-exam/question-bank.type";

interface SkillBankTableProps {
  config: SkillBankConfig;
  rows: SkillBankRow[];
  onDelete: (row: SkillBankRow) => void;
}

const SkillBankTable = ({ config, rows, onDelete }: SkillBankTableProps) => {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F7F9F6] text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
            <tr>
              <th className="px-5 py-3">#</th>
              <th className="px-5 py-3">{config.titleColumn}</th>
              <th className="px-5 py-3">{config.typeColumn}</th>
              {config.showCefr && <th className="px-5 py-3">CEFR</th>}
              <th className="px-5 py-3">Question Count</th>
              {config.showImageReady && <th className="px-5 py-3">Image Ready</th>}
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id} className="border-t border-[#EEF1EE] even:bg-[#FAFBF9]">
                <td className="px-5 py-3 text-xs text-[#657069]">{index + 1}</td>
                <td className="max-w-[320px] px-5 py-3 font-semibold text-[#202420]">
                  {row.title}
                </td>
                <td className="px-5 py-3">
                  <ToneBadge tone={row.typeTone}>{row.type}</ToneBadge>
                </td>
                {config.showCefr && (
                  <td className="px-5 py-3 text-xs text-[#3A433C]">{row.cefr}</td>
                )}
                <td className="px-5 py-3 text-xs text-[#3A433C]">{row.questionCount}</td>
                {config.showImageReady && (
                  <td className="px-5 py-3">
                    {row.imageReady ? (
                      <ToneBadge tone="lime" icon={<CircleCheck className="h-3 w-3" />}>
                        Active
                      </ToneBadge>
                    ) : (
                      <ToneBadge tone="gray">N/A</ToneBadge>
                    )}
                  </td>
                )}
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={getSkillEditorRoute(config.skill)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3DD] px-3 py-1.5 text-xs font-semibold text-[#202420] hover:bg-[#F4F7F4]"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Manage
                    </Link>
                    <button
                      type="button"
                      aria-label={`Delete ${row.title}`}
                      onClick={() => onDelete(row)}
                      className="rounded-full border border-[#DDE3DD] p-1.5 text-[#657069] hover:border-[#F5C2BD] hover:text-[#B42318]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-sm text-[#657069]">
                  No items match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <PaginationBar
        page={1}
        totalPages={2}
        summary={`Showing 1-${rows.length} of 10 items`}
        onPageChange={() => undefined}
      />
    </>
  );
};

export default SkillBankTable;
