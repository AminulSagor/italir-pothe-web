import Link from "next/link";
import { ArrowRight, CloudUpload, Eye, Image as ImageIcon, Play, Trash2, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import { getBulkPreviewRoute } from "@/constant/play-and-learn.constant";
import type { BulkUploadRow } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

interface BulkUploadTableProps {
  milestoneId: string;
  skill: PlayLearnSkill;
  rows: BulkUploadRow[];
  showAudio: boolean;
  onAttachAudio: (row: BulkUploadRow) => void;
  onRemoveAudio: (row: BulkUploadRow) => void;
  onDelete: (row: BulkUploadRow) => void;
}

const BulkUploadTable = ({
  milestoneId,
  skill,
  rows,
  showAudio,
  onAttachAudio,
  onRemoveAudio,
  onDelete,
}: BulkUploadTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#EEF1EE] bg-[#F7F9F6] text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
            <th className="w-12 px-5 py-3">#</th>
            <th className="px-3 py-3">Question Title</th>
            <th className="px-3 py-3">Test Module</th>
            {showAudio && <th className="px-3 py-3">Audio / Sample Indicator</th>}
            <th className="px-3 py-3">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id} className="border-b border-[#EEF1EE] hover:bg-[#FAFBFA]">
              <td className="px-5 py-3 text-xs text-[#657069]">{index + 1}</td>
              <td className="max-w-[300px] px-3 py-3 font-semibold text-[#202420]">{row.title}</td>
              <td className="px-3 py-3 text-xs text-[#657069]">{row.module}</td>
              {showAudio && (
                <td className="px-3 py-3">
                  <div className="w-52 space-y-1.5">
                    {row.audioFile ? (
                      <div className="flex items-center gap-2 rounded-full border-2 border-[#B5F27A] bg-[#EEFBE3] py-1 pl-1 pr-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2E5A12] text-white">
                          <Play className="h-3 w-3" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-[11px] font-bold text-[#202420]">{row.audioFile}</span>
                        <span className="text-[10px] text-[#657069]">0:04</span>
                        <button type="button" aria-label="Remove audio" onClick={() => onRemoveAudio(row)}>
                          <X className="h-3 w-3 text-[#657069]" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAttachAudio(row)}
                        className="flex w-full items-center gap-2 rounded-full border-2 border-dashed border-[#CFD8CF] px-2 py-1 text-left hover:border-[#2E5A12]"
                      >
                        <CloudUpload className="h-3.5 w-3.5 text-[#2E5A12]" />
                        <span className="text-[11px] font-semibold text-[#202420]">
                          Drop audio or browse
                          <span className="block text-[10px] font-normal text-[#657069]">.mp3, .wav, .m4a</span>
                        </span>
                      </button>
                    )}
                    {row.needsImage && (
                      <Link
                        href={getBulkPreviewRoute(milestoneId, skill, row.typeId, row.id)}
                        className="flex items-center justify-between rounded-full border border-[#F5C79A] bg-[#FCE5CF] px-3 py-1 text-[11px] font-bold text-[#8A4B12]"
                      >
                        <span className="flex items-center gap-1.5">
                          <ImageIcon className="h-3 w-3" />
                          Configure Image
                        </span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                </td>
              )}
              <td className="px-3 py-3">
                <ToneBadge tone={row.status === "ready" ? "lime" : "orange"}>{row.status}</ToneBadge>
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  <Link
                    href={getBulkPreviewRoute(milestoneId, skill, row.typeId, row.id)}
                    aria-label="Preview question"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE3DD] text-[#202420] hover:bg-[#F4F7F4]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    aria-label="Remove row"
                    onClick={() => onDelete(row)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#DDE3DD] text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={showAudio ? 6 : 5} className="px-5 py-10 text-center text-sm text-[#657069]">
                No parsed rows match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BulkUploadTable;
