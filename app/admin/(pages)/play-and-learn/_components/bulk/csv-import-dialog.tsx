"use client";

import { useRef, useState, type DragEvent } from "react";
import { CircleCheck, CloudUpload, Download, FileUp, FolderOpen, TriangleAlert, X } from "lucide-react";

import Dialog from "@/components/UI/dialogs/dialog";
import { PLAY_LEARN_SKILL_META } from "@/constant/play-and-learn.constant";
import type { BulkUploadBatch, ParsedBulkRow } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

import { checkBulkRows, createSampleCsv, MAX_BULK_QUESTIONS, parseQuestionCsv } from "../../_utils/bulk-rows.util";
import { decodeCsv } from "../../_utils/csv.util";
import { plural } from "../../_utils/question-text.util";
import { PillButton } from "../shared/pill-button";

interface CsvImportDialogProps {
  milestoneId: string;
  skill: PlayLearnSkill;
  milestoneTitle: string;
  onClose: () => void;
  onImport: (batch: BulkUploadBatch) => void;
}

const MAX_MEGABYTES = 10;

const getMessage = (error: unknown) => (error instanceof Error ? error.message : "The file could not be read.");

const downloadSample = (skill: PlayLearnSkill) => {
  // The mark at the start makes Excel show Italian letters correctly.
  const url = URL.createObjectURL(new Blob(["\uFEFF", createSampleCsv(skill)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");

  link.href = url;
  link.download = `play-and-learn-${skill}-sample.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

const CsvImportDialog = ({ milestoneId, skill, milestoneTitle, onClose, onImport }: CsvImportDialogProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [chosen, setChosen] = useState<{ fileName: string; rows: ParsedBulkRow[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isOver, setIsOver] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const close = () => {
    if (!isChecking) onClose();
  };

  const choose = async (file?: File) => {
    if (!file || isChecking) return;

    setChosen(null);
    setError(null);
    try {
      if (!file.name.toLowerCase().endsWith(".csv")) throw new Error("Choose a .csv file.");
      if (file.size > MAX_MEGABYTES * 1024 * 1024) {
        throw new Error(`The file can be at most ${MAX_MEGABYTES} MB.`);
      }
      setChosen({ fileName: file.name, rows: parseQuestionCsv(skill, decodeCsv(await file.arrayBuffer())) });
    } catch (problem) {
      setError(getMessage(problem));
    }
  };

  const importRows = async () => {
    if (!chosen) return;

    setIsChecking(true);
    setError(null);
    try {
      onImport({ milestoneId, skill, fileName: chosen.fileName, rows: await checkBulkRows(skill, chosen.rows) });
    } catch (problem) {
      setError(getMessage(problem));
      setIsChecking(false);
    }
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsOver(false);
    void choose(event.dataTransfer.files[0]);
  };

  return (
    <Dialog open onClose={close} size="lg">
      <div className="flex items-start justify-between gap-3 border-b border-[#D7DCD0] pb-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ADF683] text-[#1E4F00]">
            <FileUp className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#1A1C1C]">Import Question Bank CSV</h2>
            <p className="max-w-sm text-xs text-[#41493B]">
              Bulk upload {PLAY_LEARN_SKILL_META[skill].label.toLowerCase()} questions for {milestoneTitle}.
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close"
          disabled={isChecking}
          onClick={close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D7DCD0] bg-[#F3F4F3] hover:bg-[#EBECE9]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsOver(true);
        }}
        onDragLeave={() => setIsOver(false)}
        onDrop={handleDrop}
        className={`mt-5 flex flex-col items-center gap-2 rounded-3xl border-2 border-dashed px-4 py-8 text-center ${
          isOver ? "border-[#1E4F00] bg-[#EAFCE0]" : "border-[#7C9A68] bg-[#F7F8F7]"
        }`}
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ADF683] text-[#1E4F00]">
          {chosen ? <CircleCheck className="h-6 w-6" /> : <CloudUpload className="h-6 w-6" />}
        </span>
        <p className="max-w-full break-words text-sm font-bold text-[#1A1C1C]">
          {chosen ? chosen.fileName : "Drag & drop your question bank .csv file here"}
        </p>
        <p className="text-xs text-[#41493B]">
          {chosen
            ? `${plural(chosen.rows.length, "question")} found`
            : "or browse from your computer to import questions in bulk"}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(event) => {
            void choose(event.target.files?.[0]);
            // Lets the same file be chosen again after it was corrected.
            event.target.value = "";
          }}
        />
        <PillButton tone="light" size="sm" disabled={isChecking} onClick={() => inputRef.current?.click()}>
          <FolderOpen className="h-4 w-4" />
          {chosen ? "Choose Another File" : "Choose CSV File"}
        </PillButton>
        <p className="text-xs text-[#41493B]">
          UTF-8 .csv up to {MAX_MEGABYTES} MB · Max {MAX_BULK_QUESTIONS} questions per upload
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex gap-2 rounded-2xl border border-[#F3B5B0] bg-[#FDE2E0] px-4 py-3 text-xs text-[#8A1C13]"
        >
          <TriangleAlert className="h-4 w-4 shrink-0" />
          <p className="whitespace-pre-line">{error}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#41493B]">
        <p className="max-w-sm">
          The sample has one example of every format. Separate values with <span className="font-bold">|</span>. Audio
          and images are added in the next step.
        </p>
        <button
          type="button"
          onClick={() => downloadSample(skill)}
          className="inline-flex items-center gap-1.5 font-bold text-[#1E4F00] underline"
        >
          <Download className="h-3.5 w-3.5" />
          Download sample CSV
        </button>
      </div>

      <div className="mt-5 flex justify-end gap-2 border-t border-[#D7DCD0] pt-4">
        <PillButton tone="light" disabled={isChecking} onClick={close}>
          Cancel
        </PillButton>
        <PillButton tone="forest" disabled={!chosen || isChecking} onClick={importRows}>
          <CircleCheck className="h-4 w-4" />
          {isChecking ? "Checking..." : "Import CSV Questions"}
        </PillButton>
      </div>
    </Dialog>
  );
};

export default CsvImportDialog;
