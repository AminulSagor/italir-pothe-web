import Link from "next/link";
import { CircleCheck, FileWarning, SlidersHorizontal, Trash2 } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import { getCreateQuestionRoute } from "@/constant/play-and-learn.constant";
import type { MediaStatus, PlayLearnSkill, SkillQuestionRow } from "@/types/play-and-learn/question-bank.type";

interface SkillQuestionTableProps {
  milestoneId: string;
  skill: PlayLearnSkill;
  mediaLabel: string;
  rows: SkillQuestionRow[];
  offset: number;
  onDelete: (row: SkillQuestionRow) => void;
}

const MediaBadge = ({ media }: { media: MediaStatus }) => {
  if (media === "uploaded")
    return (
      <ToneBadge tone="lime" icon={<CircleCheck className="h-3 w-3" />}>
        Uploaded
      </ToneBadge>
    );
  if (media === "missing")
    return (
      <ToneBadge tone="gray" icon={<FileWarning className="h-3 w-3" />}>
        Missing
      </ToneBadge>
    );
  return <span className="text-xs text-[#9AA39C]">Not required</span>;
};

const SkillQuestionTable = ({ milestoneId, skill, mediaLabel, rows, offset, onDelete }: SkillQuestionTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#EEF1EE] bg-[#F7F9F6] text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
            <th className="w-12 px-5 py-3">#</th>
            <th className="px-3 py-3">Question Title</th>
            <th className="px-3 py-3">Creation Date</th>
            <th className="px-3 py-3">{mediaLabel}</th>
            <th className="px-3 py-3">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id} className="border-b border-[#EEF1EE] hover:bg-[#FAFBFA]">
              <td className="px-5 py-3 text-xs text-[#657069]">{offset + index + 1}</td>
              <td className="max-w-[320px] px-3 py-3 font-semibold text-[#202420]">{row.title}</td>
              <td className="px-3 py-3 text-xs text-[#657069]">{row.createdAt}</td>
              <td className="px-3 py-3">
                <MediaBadge media={row.media} />
              </td>
              <td className="px-3 py-3">
                <ToneBadge tone={row.status === "active" ? "lime" : "orange"}>{row.status}</ToneBadge>
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  <Link
                    href={getCreateQuestionRoute(milestoneId, skill, row.typeId)}
                    className="inline-flex h-7 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 text-[11px] font-bold text-[#202420] hover:bg-[#F4F7F4]"
                  >
                    <SlidersHorizontal className="h-3 w-3" />
                    Manage
                  </Link>
                  <button
                    type="button"
                    aria-label="Delete question"
                    onClick={() => onDelete(row)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#657069]">
                No questions match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SkillQuestionTable;
