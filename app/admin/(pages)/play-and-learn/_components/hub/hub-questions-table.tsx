import { PLAY_LEARN_SKILL_META } from "@/constant/play-and-learn.constant";
import type { QuestionRow } from "@/types/play-and-learn/question-bank.type";

import ManageLink from "../shared/manage-link";
import PlayBadge from "../shared/play-badge";

interface HubQuestionsTableProps {
  milestoneId: string;
  rows: QuestionRow[];
  offset: number;
}

const HubQuestionsTable = ({ milestoneId, rows, offset }: HubQuestionsTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#D7DCD0] bg-[#F3F4F3] text-[11px] font-bold uppercase tracking-wide text-[#41493B]">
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
              <tr key={row.id} className="border-b border-[#D7DCD0] odd:bg-white even:bg-[#F9F9F9]">
                <td className="px-5 py-3 text-xs text-[#41493B]">{offset + index + 1}</td>
                <td className="px-3 py-3 font-bold text-[#1A1C1C]">{row.title}</td>
                <td className="px-3 py-3">
                  <PlayBadge tone={meta.badgeTone}>{meta.label}</PlayBadge>
                </td>
                <td className="px-3 py-3 text-xs text-[#41493B]">{row.typeLabel}</td>
                <td className="px-5 py-3 text-right">
                  <ManageLink milestoneId={milestoneId} question={row} />
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#41493B]">
                No questions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HubQuestionsTable;
