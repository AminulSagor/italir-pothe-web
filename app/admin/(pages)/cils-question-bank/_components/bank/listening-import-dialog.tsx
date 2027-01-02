"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Headphones, ListChecks, Upload } from "lucide-react";

import FilterChips from "@/components/UI/filters/filter-chips";
import LabeledField from "@/components/UI/inputs/labeled-field";
import { getEditSetRoute } from "@/constant/cils-exam.constant";
import {
  createQuestionSet,
  MEDIA_ACCEPT,
  MEDIA_LIMITS,
  uploadSetFile,
} from "@/service/cils-exam/question-set.service";
import type { CilsPart, SetFile } from "@/types/cils-exam/question-set.type";

import { formatClock } from "../../_utils/clock.util";
import {
  checkCueRows,
  CUE_COLUMNS,
  CUE_SAMPLES,
  guessPart,
  MAX_CUE_ROWS,
  REQUIRED_CUE_COLUMNS,
  type CueRow,
} from "../../_utils/cue-sheet.util";
import { downloadCsv, formatSize, readCsvFile, type CsvFile } from "../../_utils/import-file.util";
import { describeSetProblem, readProblems } from "../../_utils/set-problem.util";
import { countLabel } from "../../_utils/skill-bank.util";
import BulkImportDropzone from "./bulk-import-dropzone";
import CueSheetPreview from "./cue-sheet-preview";
import ImportDialogFrame from "./import-dialog-frame";
import type { ImportDialogProps } from "./set-import-dialog";

const PART_OPTIONS: { value: "1" | "2"; label: string }[] = [
  { value: "1", label: "Part 1 · Dialogues" },
  { value: "2", label: "Part 2 · Announcements" },
];

/** One audio and one sheet with its questions make one question set. */
const ListeningImportDialog = ({ onClose, onImported }: ImportDialogProps) => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [part, setPart] = useState<CilsPart>(1);
  const [audio, setAudio] = useState<{ file: SetFile; sizeBytes: number } | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [sheet, setSheet] = useState<CsvFile | null>(null);
  const [rows, setRows] = useState<CueRow[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reviewCount = rows.filter((row) => row.problems.length > 0).length;
  const canSave = Boolean(audio && rows.length && title.trim()) && progress === null && !isChecking && !isSaving;

  const showError = (problem: unknown) => setError(readProblems(problem).map(describeSetProblem).join("\n"));

  const uploadAudio = async (file: File) => {
    setProgress(0);
    setError(null);
    try {
      setAudio({ file: await uploadSetFile(file, "audio", setProgress), sizeBytes: file.size });
    } catch (problem) {
      showError(problem);
    }
    setProgress(null);
  };

  const clearSheet = () => {
    setSheet(null);
    setRows([]);
  };

  const check = async (read: () => Promise<{ sheet: CsvFile; part: CilsPart }>) => {
    setIsChecking(true);
    setError(null);
    try {
      const next = await read();

      setRows(await checkCueRows(next.sheet.rows, next.part));
      setSheet(next.sheet);
      setPart(next.part);
    } catch (problem) {
      showError(problem);
    }
    setIsChecking(false);
  };

  const chooseSheet = (file: File) =>
    check(async () => {
      clearSheet();
      const found = await readCsvFile(file, {
        columns: CUE_COLUMNS,
        requiredColumns: REQUIRED_CUE_COLUMNS,
        maxRows: MAX_CUE_ROWS,
      });

      return { sheet: found, part: guessPart(found.rows) };
    });

  const changePart = (next: CilsPart) => {
    if (sheet) void check(async () => ({ sheet, part: next }));
    else setPart(next);
  };

  const save = async () => {
    if (!audio) return;

    const isReady = reviewCount === 0;

    setIsSaving(true);
    setError(null);
    try {
      const saved = await createQuestionSet({
        skill: "listening",
        part,
        title: title.trim(),
        content: { audioFileId: audio.file.fileId, questions: rows.map((row) => row.question) },
        status: isReady ? "published" : "draft",
      });

      toast.success(
        isReady
          ? `${countLabel(rows.length, "question")} imported and published`
          : "Saved as draft. Fix the marked questions, then publish.",
      );
      onImported();
      onClose();
      if (!isReady) router.push(getEditSetRoute("listening", saved.id));
    } catch (problem) {
      showError(problem);
      setIsSaving(false);
    }
  };

  return (
    <ImportDialogFrame
      title="Bulk Import Listening Test Items"
      badge="Audio + Cue Sheet"
      description="Drop the master audio track and its question sheet. Together they make one question."
      error={error}
      isBusy={isSaving || progress !== null}
      onDownloadSample={() => downloadCsv(`cils-listening-part-${part}-sample.csv`, CUE_SAMPLES[part])}
      onClose={onClose}
      footer={
        sheet && (
          <>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#202420]">
              <ListChecks className="h-4 w-4 text-[#2E5A12]" />
              {countLabel(rows.length - reviewCount, "mapped item")} ready · {countLabel(reviewCount, "row")} to review
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={onClose}
                className="h-9 rounded-full border border-[#DDE3DD] px-4 text-xs font-bold hover:bg-[#F4F7F4] disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!canSave}
                onClick={save}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#2E5A12] px-4 text-xs font-bold text-white hover:bg-[#244A0D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Upload className="h-3.5 w-3.5" />
                {isSaving
                  ? "Importing..."
                  : reviewCount > 0
                    ? `Save as Draft & Fix (${reviewCount})`
                    : `Finalize Import (${rows.length})`}
              </button>
            </div>
          </>
        )
      }
    >
      <div className="grid items-end gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
        <LabeledField
          label="Question Title"
          value={title}
          placeholder="Write your question title (this is just for you to organize)"
          onChange={(event) => setTitle(event.target.value)}
        />
        <FilterChips
          options={PART_OPTIONS}
          value={part === 1 ? "1" : "2"}
          onChange={(value) => changePart(value === "1" ? 1 : 2)}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <BulkImportDropzone
          title="Drop Master Audio Track"
          formats={MEDIA_LIMITS.audio}
          accept={MEDIA_ACCEPT.audio}
          icon={Headphones}
          file={
            audio && {
              name: audio.file.originalName,
              meta: [
                formatSize(audio.sizeBytes),
                audio.file.durationSeconds !== null && `${formatClock(audio.file.durationSeconds)} duration detected`,
              ]
                .filter(Boolean)
                .join(" · "),
            }
          }
          busyLabel={progress === null ? null : `Uploading ${progress}%`}
          onFile={uploadAudio}
          onClear={() => setAudio(null)}
        />
        <BulkImportDropzone
          title="Drop Item Text & Cue Sheet"
          formats={`.CSV (Max 5 MB, ${MAX_CUE_ROWS} questions)`}
          accept=".csv"
          file={
            sheet && {
              name: sheet.fileName,
              meta: `${formatSize(sheet.sizeBytes)} · ${countLabel(rows.length, "item")} parsed (${rows.length - reviewCount} mapped, ${reviewCount} to review)`,
            }
          }
          busyLabel={isChecking ? "Checking the file..." : null}
          onFile={chooseSheet}
          onClear={clearSheet}
        />
      </div>

      {rows.length > 0 && <CueSheetPreview rows={rows} />}
      {sheet && !canSave && !isSaving && !isChecking && progress === null && (
        <p className="text-xs font-semibold text-[#B45309]">
          {audio ? "Write the question title to finish the import." : "Add the audio file to finish the import."}
        </p>
      )}
    </ImportDialogFrame>
  );
};

export default ListeningImportDialog;
