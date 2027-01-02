"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CircleAlert, CircleCheck, Copy, Download, ListChecks, Upload } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import { importQuestionSets } from "@/service/cils-exam/question-set.service";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";

import { PART_COLUMN, TITLE_COLUMN, type ImportSkill } from "../../_forms/import-columns";
import { downloadCsv, formatSize, readCsvFile, type CsvFile } from "../../_utils/import-file.util";
import { createImportPrompt } from "../../_utils/import-prompt.util";
import {
  checkImportRows,
  createFixList,
  createSampleRows,
  getImportColumns,
  MAX_IMPORT_ROWS,
  type ImportRow,
} from "../../_utils/set-import.util";
import { readProblems } from "../../_utils/set-problem.util";
import { countLabel } from "../../_utils/skill-bank.util";
import BulkImportDropzone from "./bulk-import-dropzone";
import FaultyRowCard from "./faulty-row-card";
import ImportDialogFrame from "./import-dialog-frame";

export interface ImportDialogProps {
  skill: CilsSkill;
  onClose: () => void;
  onImported: () => void;
}

const TITLES: Record<ImportSkill, string> = {
  reading: "Bulk Import Reading Questions",
  writing: "Bulk Import Writing Questions",
  speaking: "Bulk Import Oral Questions",
};

type BusyState = "reading" | "checking" | "importing";

/** One CSV file where every row is a whole question set. */
const SetImportDialog = ({ skill: anySkill, onClose, onImported }: ImportDialogProps) => {
  const skill = anySkill as ImportSkill;
  const [file, setFile] = useState<Omit<CsvFile, "rows"> | null>(null);
  const [rows, setRows] = useState<ImportRow[]>([]);
  const [busy, setBusy] = useState<BusyState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const valid = rows.filter((row) => row.problems.length === 0);
  const faulty = rows.filter((row) => row.problems.length > 0);
  const hasImages = skill === "writing";

  const run = async (state: BusyState, action: () => Promise<void>) => {
    setBusy(state);
    setError(null);
    try {
      await action();
    } catch (problem) {
      setError(readProblems(problem).join("\n"));
    }
    setBusy(null);
  };

  const clear = () => {
    setFile(null);
    setRows([]);
    setError(null);
  };

  const choose = (chosen: File) =>
    run("reading", async () => {
      clear();
      const { rows: found, ...details } = await readCsvFile(chosen, {
        columns: getImportColumns(skill),
        requiredColumns: [PART_COLUMN, TITLE_COLUMN],
        maxRows: MAX_IMPORT_ROWS,
      });

      setRows(await checkImportRows(skill, found));
      setFile(details);
    });

  const fixRow = (line: number, cells: Record<string, string>) =>
    run("checking", async () => {
      const [fixed] = await checkImportRows(skill, [{ line, cells }]);

      setRows((current) => current.map((row) => (row.line === line ? fixed : row)));
    });

  const importValid = (exportFixList: boolean) =>
    run("importing", async () => {
      const { created, drafts } = await importQuestionSets(
        skill,
        valid.flatMap(({ set }) => set ?? []),
      );

      if (exportFixList) downloadCsv(`cils-${skill}-fix-list.csv`, createFixList(skill, faulty));
      toast.success(
        drafts > 0
          ? `${countLabel(created, "question")} imported. ${drafts} saved as draft until the images are uploaded.`
          : `${countLabel(created, "question")} imported and published`,
      );
      onImported();
      onClose();
    });

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(createImportPrompt(skill));
      toast.success("Prompt copied");
    } catch {
      toast.error("The prompt could not be copied.");
    }
  };

  return (
    <ImportDialogFrame
      title={TITLES[skill]}
      badge="Part 1 & Part 2"
      description="Upload a CSV file, review valid rows alongside faulty rows, fix errors inline, or import valid entries and export a fix-list."
      headerAction={
        <button
          type="button"
          onClick={copyPrompt}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#B5F27A] px-4 text-xs font-bold text-[#1F3D0C] hover:bg-[#A3E665]"
        >
          <Copy className="h-3.5 w-3.5" />
          Copy Prompt
        </button>
      }
      error={error}
      isBusy={busy === "importing"}
      onDownloadSample={() => downloadCsv(`cils-${skill}-sample.csv`, createSampleRows(skill))}
      onClose={onClose}
      footer={
        file && (
          <>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#202420]">
              <ListChecks className="h-4 w-4 text-[#2E5A12]" />
              {countLabel(valid.length, "valid row")} ready · {countLabel(faulty.length, "faulty row")} to review
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busy !== null}
                onClick={onClose}
                className="h-9 rounded-full border border-[#DDE3DD] px-4 text-xs font-bold hover:bg-[#F4F7F4] disabled:opacity-60"
              >
                Cancel
              </button>
              {faulty.length > 0 && valid.length > 0 && (
                <button
                  type="button"
                  disabled={busy !== null}
                  onClick={() => importValid(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F3B5B0] px-4 text-xs font-bold text-[#B42318] hover:bg-[#FDECEA] disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" />
                  Import {valid.length} Valid & Export Fix-List ({faulty.length})
                </button>
              )}
              <button
                type="button"
                disabled={busy !== null || valid.length === 0}
                onClick={() => importValid(false)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#2E5A12] px-4 text-xs font-bold text-white hover:bg-[#244A0D] disabled:opacity-60"
              >
                <Upload className="h-3.5 w-3.5" />
                {busy === "importing" ? "Importing..." : `Import Valid Only (${valid.length})`}
              </button>
            </div>
          </>
        )
      }
    >
      <BulkImportDropzone
        title="Drop your questions CSV file here"
        formats={`.CSV (Max 5 MB, ${MAX_IMPORT_ROWS} rows)`}
        accept=".csv"
        file={
          file && {
            name: file.fileName,
            meta: `${formatSize(file.sizeBytes)} · ${countLabel(rows.length, "row")} parsed (${valid.length} valid, ${faulty.length} faulty)`,
          }
        }
        busyLabel={busy === "reading" ? "Checking the file..." : null}
        onFile={choose}
        onClear={clear}
      />

      {file && (
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#EEF1EE] bg-[#F7F9F6] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#202420]">
                <CircleCheck className="h-4 w-4 text-[#2E5A12]" />
                Valid Rows
              </h3>
              <ToneBadge tone="lime">{valid.length} ready</ToneBadge>
            </div>
            <div className="max-h-[380px] overflow-auto rounded-xl border border-[#E4E9E4] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F9F6] text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
                  <tr>
                    <th className="px-3 py-2">Row</th>
                    <th className="px-3 py-2">Part</th>
                    <th className="px-3 py-2">Question Title</th>
                    {hasImages && <th className="px-3 py-2">Image</th>}
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {valid.map((row) => (
                    <tr key={row.line} className="border-t border-[#EEF1EE]">
                      <td className="px-3 py-2.5 text-[#657069]">{row.line}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-[#3F7A12]">
                        Part {row.set?.part}
                      </td>
                      <td className="px-3 py-2.5 text-[#202420]">{row.set?.title}</td>
                      {hasImages && (
                        <td className="px-3 py-2.5">
                          {row.check?.mediaStatus === "missing" ? (
                            <ToneBadge tone="orange">Image Pending</ToneBadge>
                          ) : (
                            "N/A"
                          )}
                        </td>
                      )}
                      <td className="px-3 py-2.5">
                        <ToneBadge tone="lime">Valid</ToneBadge>
                      </td>
                    </tr>
                  ))}
                  {valid.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-3 py-8 text-center text-[#657069]">
                        No valid rows yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-[#F3B5B0] bg-[#FFF7F6] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#202420]">
                <CircleAlert className="h-4 w-4 text-[#B42318]" />
                Faulty Rows · Inline Fix
              </h3>
              <ToneBadge tone={faulty.length ? "red" : "lime"}>{faulty.length} to fix</ToneBadge>
            </div>
            <div className="max-h-[380px] space-y-3 overflow-y-auto">
              {faulty.map((row) => (
                <FaultyRowCard
                  key={row.line}
                  row={row}
                  disabled={busy !== null}
                  onFix={(cells) => fixRow(row.line, cells)}
                />
              ))}
              {faulty.length === 0 && (
                <p className="py-8 text-center text-xs text-[#657069]">Every row is fine.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </ImportDialogFrame>
  );
};

export default SetImportDialog;
