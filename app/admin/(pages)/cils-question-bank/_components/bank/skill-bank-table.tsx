"use client";

import Link from "next/link";
import { CircleCheck, SlidersHorizontal, Trash2 } from "lucide-react";

import TablePager from "@/app/admin/(pages)/play-and-learn/_components/shared/table-pager";
import ToneBadge from "@/components/UI/badges/tone-badge";
import { getEditSetRoute } from "@/constant/cils-exam.constant";
import type { QuestionSetPage, QuestionSetRow, SetMediaStatus } from "@/types/cils-exam/question-set.type";

import { getItemCountLabel, PART_TONES, type SkillBankText } from "../../_utils/skill-bank.util";
import SetTitle from "./set-title";

interface SkillBankTableProps {
  text: SkillBankText;
  data: QuestionSetPage;
  onPageChange: (page: number) => void;
  onDelete: (row: QuestionSetRow) => void;
}

const IMAGE_BADGES: Record<SetMediaStatus, React.ReactNode> = {
  uploaded: (
    <ToneBadge tone="lime" icon={<CircleCheck className="h-3 w-3" />}>
      Active
    </ToneBadge>
  ),
  missing: <ToneBadge tone="orange">Image Pending</ToneBadge>,
  none: <ToneBadge tone="gray">N/A</ToneBadge>,
};

const SkillBankTable = ({ text, data, onPageChange, onDelete }: SkillBankTableProps) => {
  const { items, pagination } = data;
  const firstNumber = (pagination.page - 1) * pagination.limit + 1;

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[#F7F9F6] text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
            <tr>
              <th className="px-5 py-3">#</th>
              <th className="px-5 py-3">Question Title</th>
              <th className="px-5 py-3">{text.typeColumn}</th>
              <th className="px-5 py-3">Question Count</th>
              {text.showImageReady && <th className="px-5 py-3">Image Ready</th>}
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((row, index) => (
              <tr key={row.id} className="border-t border-[#EEF1EE] even:bg-[#FAFBF9]">
                <td className="px-5 py-3 text-xs text-[#657069]">{firstNumber + index}</td>
                <td className="max-w-[320px] px-5 py-3 font-semibold text-[#202420]">
                  <SetTitle set={row} />
                </td>
                <td className="px-5 py-3">
                  <ToneBadge tone={PART_TONES[row.part]}>{row.label}</ToneBadge>
                </td>
                <td className="px-5 py-3 text-xs text-[#3A433C]">{getItemCountLabel(row)}</td>
                {text.showImageReady && <td className="px-5 py-3">{IMAGE_BADGES[row.mediaStatus]}</td>}
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={getEditSetRoute(row.skill, row.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3DD] px-3 py-1.5 text-xs font-semibold text-[#202420] hover:bg-[#F4F7F4]"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Manage
                    </Link>
                    <button
                      type="button"
                      aria-label={`Delete ${row.title || "question"}`}
                      onClick={() => onDelete(row)}
                      className="rounded-full border border-[#DDE3DD] p-1.5 text-[#657069] hover:border-[#F5C2BD] hover:text-[#B42318]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#657069]">
                  No questions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <TablePager {...pagination} onPageChange={onPageChange} />
    </>
  );
};

export default SkillBankTable;
