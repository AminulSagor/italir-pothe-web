import { ArrowRight, AudioLines, Eye, Image as ImageIcon, Trash2 } from "lucide-react";

import type { BulkRowStatus, BulkUploadRow } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnSkill, QuestionContent, QuestionFile } from "@/types/play-and-learn/question-bank.type";

import { findQuestionForm } from "../../_forms";
import { getBulkRowProblems, getBulkRowStatus } from "../../_utils/bulk-rows.util";
import PlayBadge, { type PlayBadgeTone } from "../shared/play-badge";
import BulkAudioCell from "./bulk-audio-cell";

interface BulkUploadTableProps {
  skill: PlayLearnSkill;
  rows: BulkUploadRow[];
  files: Record<string, QuestionFile>;
  showMedia: boolean;
  disabled: boolean;
  /** A row cannot be edited while a file is still on its way to it. */
  isUploading: boolean;
  onUploadStart: () => void;
  onUploadEnd: () => void;
  onAudioChange: (row: BulkUploadRow, file: QuestionFile | null) => void;
  onEdit: (row: BulkUploadRow) => void;
  onDelete: (row: BulkUploadRow) => void;
}

const STATUS: Record<BulkRowStatus, { label: string; tone: PlayBadgeTone }> = {
  ready: { label: "Ready", tone: "bright" },
  draft: { label: "Draft", tone: "orange" },
  fix: { label: "Fix", tone: "dark" },
};

const VISIBLE_PROBLEMS = 2;

const hasFile = (content: QuestionContent, name: string): boolean =>
  name in content ||
  Object.values(content).some(
    (value) => Array.isArray(value) && value.some((item) => item && typeof item === "object" && name in item),
  );

const BulkUploadTable = ({
  skill,
  rows,
  files,
  showMedia,
  disabled,
  isUploading,
  onUploadStart,
  onUploadEnd,
  onAudioChange,
  onEdit,
  onDelete,
}: BulkUploadTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#D7DCD0] bg-[#F3F4F3] text-[11px] font-bold uppercase tracking-wide text-[#41493B]">
            <th className="w-16 px-5 py-3">Row</th>
            <th className="px-3 py-3">Question Title</th>
            <th className="px-3 py-3">Test Module</th>
            {showMedia && <th className="px-3 py-3">Audio / Image</th>}
            <th className="px-3 py-3">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const form = findQuestionForm(skill, row.typeId);
            const status = STATUS[getBulkRowStatus(row)];
            const problems = getBulkRowProblems(row);
            const { audioFileId } = row.content;
            const takesOneAudio = "audioFileId" in form.initial;
            const needsImage = hasFile(form.initial, "imageFileId");
            const isAudioReady = !needsImage && row.mediaStatus === "uploaded";

            return (
              <tr key={row.id} className="border-b border-[#D7DCD0] align-top odd:bg-white even:bg-[#F9F9F9]">
                <td className="px-5 py-3 text-xs text-[#41493B]">{row.line}</td>
                <td className="max-w-[320px] px-3 py-3">
                  <p className="font-bold text-[#1A1C1C]">{row.title}</p>
                  {problems.slice(0, VISIBLE_PROBLEMS).map((problem) => (
                    <p key={problem} className="mt-0.5 text-[11px] text-[#8A4B12]">
                      {problem}
                    </p>
                  ))}
                  {problems.length > VISIBLE_PROBLEMS && (
                    <p title={problems.slice(VISIBLE_PROBLEMS).join("\n")} className="text-[11px] text-[#41493B]">
                      and {problems.length - VISIBLE_PROBLEMS} more
                    </p>
                  )}
                </td>
                <td className="px-3 py-3 text-xs text-[#41493B]">{form.label}</td>
                {showMedia && (
                  <td className="px-3 py-3">
                    <div className="w-52 space-y-1.5">
                      {takesOneAudio && (
                        <BulkAudioCell
                          file={typeof audioFileId === "string" ? files[audioFileId] : undefined}
                          disabled={disabled}
                          onUploadStart={onUploadStart}
                          onUploadEnd={onUploadEnd}
                          onChange={(file) => onAudioChange(row, file)}
                        />
                      )}
                      {(needsImage || (!takesOneAudio && hasFile(form.initial, "audioFileId"))) && (
                        <button
                          type="button"
                          disabled={disabled || isUploading}
                          onClick={() => onEdit(row)}
                          className={`flex w-full items-center justify-between rounded-full border px-3 py-1 text-[11px] font-bold ${
                            isAudioReady
                              ? "border-[#2B6C00] bg-[#EAFCE0] text-[#1E4F00]"
                              : "border-[#FFB870] bg-[#FFE7D2] text-[#6B3D00]"
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            {needsImage ? <ImageIcon className="h-3 w-3" /> : <AudioLines className="h-3 w-3" />}
                            {needsImage ? "Configure Image" : isAudioReady ? "Audio Ready" : "Configure Audio"}
                          </span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </td>
                )}
                <td className="px-3 py-3">
                  <PlayBadge tone={status.tone}>{status.label}</PlayBadge>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      aria-label={`Preview and edit row ${row.line}`}
                      disabled={disabled || isUploading}
                      onClick={() => onEdit(row)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7DCD0] text-[#1A1C1C] hover:bg-[#F3F4F3] disabled:opacity-50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove row ${row.line}`}
                      disabled={disabled}
                      onClick={() => onDelete(row)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7DCD0] text-[#41493B] hover:bg-[#FDE2E0] hover:text-[#B42318] disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={showMedia ? 6 : 5} className="px-5 py-10 text-center text-sm text-[#41493B]">
                No rows match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BulkUploadTable;
