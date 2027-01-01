import type { ReactNode } from "react";
import { CircleCheck, FileWarning, Minus, Trash2 } from "lucide-react";

import type { MediaStatus, QuestionRow } from "@/types/play-and-learn/question-bank.type";

import ManageLink from "../shared/manage-link";
import PlayBadge from "../shared/play-badge";

interface SkillQuestionTableProps {
  milestoneId: string;
  mediaLabel?: string;
  rows: QuestionRow[];
  offset: number;
  onDelete: (row: QuestionRow) => void;
}

const MEDIA_BADGES: Record<MediaStatus, ReactNode> = {
  uploaded: <PlayBadge icon={<CircleCheck className="h-3 w-3" />}>Uploaded</PlayBadge>,
  missing: (
    <PlayBadge tone="gray" icon={<FileWarning className="h-3 w-3" />}>
      Missing
    </PlayBadge>
  ),
  none: (
    <PlayBadge tone="gray" icon={<Minus className="h-3 w-3" />}>
      N/A
    </PlayBadge>
  ),
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const SkillQuestionTable = ({ milestoneId, mediaLabel, rows, offset, onDelete }: SkillQuestionTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#D7DCD0] bg-[#F3F4F3] text-[11px] font-bold uppercase tracking-wide text-[#41493B]">
            <th className="w-12 px-5 py-3">#</th>
            <th className="px-3 py-3">Question Title</th>
            <th className="px-3 py-3">Creation Date</th>
            {mediaLabel && <th className="px-3 py-3">{mediaLabel}</th>}
            <th className="px-3 py-3">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id} className="border-b border-[#D7DCD0] odd:bg-white even:bg-[#F9F9F9]">
              <td className="px-5 py-3 text-xs text-[#41493B]">{offset + index + 1}</td>
              <td className="max-w-[340px] px-3 py-3 font-bold text-[#1A1C1C]">{row.title}</td>
              <td className="whitespace-nowrap px-3 py-3 text-xs text-[#41493B]">{formatDate(row.createdAt)}</td>
              {mediaLabel && <td className="px-3 py-3">{MEDIA_BADGES[row.mediaStatus]}</td>}
              <td className="px-3 py-3">
                <PlayBadge tone={row.status === "active" ? "bright" : "orange"}>{row.status}</PlayBadge>
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  <ManageLink milestoneId={milestoneId} question={row} />
                  <button
                    type="button"
                    aria-label={`Delete ${row.title}`}
                    onClick={() => onDelete(row)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7DCD0] text-[#41493B] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={mediaLabel ? 6 : 5} className="px-5 py-10 text-center text-sm text-[#41493B]">
                No questions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SkillQuestionTable;
