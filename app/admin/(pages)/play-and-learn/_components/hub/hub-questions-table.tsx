import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import { getCreateQuestionRoute, PLAY_LEARN_SKILL_META } from "@/constant/play-and-learn.constant";
import type { HubQuestionRow } from "@/types/play-and-learn/question-bank.type";

interface HubQuestionsTableProps {
  milestoneId: string;
  rows: HubQuestionRow[];
  offset: number;
}

const HubQuestionsTable = ({ milestoneId, rows, offset }: HubQuestionsTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#EEF1EE] bg-[#F7F9F6] text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
            <th className="w-12 px-5 py-3">#</th>
            <th className="px-3 py-3">Question / Prompt</th>
            <th className="px-3 py-3">Skill</th>
            <th className="px-3 py-3">Format</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const meta = PLAY_LEARN_SKILL_META[row.skill];

            return (
              <tr key={row.id} className="border-b border-[#EEF1EE] hover:bg-[#FAFBFA]">
                <td className="px-5 py-3 text-xs text-[#657069]">{offset + index + 1}</td>
                <td className="px-3 py-3 font-semibold text-[#202420]">{row.prompt}</td>
                <td className="px-3 py-3">
                  <ToneBadge tone={meta.badgeTone}>{meta.label}</ToneBadge>
                </td>
                <td className="px-3 py-3 text-xs text-[#657069]">{row.format}</td>
                <td className="px-5 py-3 text-right">
                  <Link
                    href={getCreateQuestionRoute(milestoneId, row.skill, row.typeId)}
                    className="inline-flex h-7 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 text-[11px] font-bold text-[#202420] hover:bg-[#F4F7F4]"
                  >
                    <SlidersHorizontal className="h-3 w-3" />
                    Manage
                  </Link>
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#657069]">
                No questions match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HubQuestionsTable;
