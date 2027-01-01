"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FileAudio, FileCheck2, Layers, Upload } from "lucide-react";

import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import {
  getSkillBankRoute,
  getSkillHubRoute,
  PLAY_LEARN_ROUTE,
  PLAY_LEARN_SKILL_META,
} from "@/constant/play-and-learn.constant";
import { useUnsavedChangesWarning } from "@/hooks/use-unsaved-changes-warning";
import { createQuestions } from "@/service/play-and-learn/play-and-learn.service";
import type {
  BulkMediaFilter,
  BulkRowStatus,
  BulkUploadBatch,
  BulkUploadRow,
  ParsedBulkRow,
} from "@/types/play-and-learn/bulk-upload.type";
import type { QuestionFile } from "@/types/play-and-learn/question-bank.type";

import { findQuestionForm, QUESTION_FORMS } from "../../_forms";
import { keepBulkBatch } from "../../_utils/bulk-batch.util";
import { checkBulkRows, getBulkRowStatus } from "../../_utils/bulk-rows.util";
import type { MilestonePlace } from "../../_utils/milestone-lookup.util";
import { plural } from "../../_utils/question-text.util";
import BulkPreviewStrip from "../editor/bulk-preview-strip";
import QuestionEditor from "../editor/question-editor";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import PlayBadge from "../shared/play-badge";
import { PillButton } from "../shared/pill-button";
import PlayStatCard from "../shared/play-stat-card";
import TablePager from "../shared/table-pager";
import BulkUploadTable from "./bulk-upload-table";

const PAGE_SIZE = 20;
const SELECT_CLASSES =
  "h-9 rounded-full border border-[#D7DCD0] bg-white px-3 text-xs font-bold text-[#1A1C1C] outline-none";

interface BulkUploadPreviewProps {
  place: MilestonePlace;
  batch: BulkUploadBatch;
}

const BulkUploadPreview = ({ place, batch }: BulkUploadPreviewProps) => {
  const { milestoneId, skill, fileName } = batch;
  const router = useRouter();
  const meta = PLAY_LEARN_SKILL_META[skill];
  const bankRoute = getSkillBankRoute(milestoneId, skill);
  const showMedia = skill !== "reading";

  const [rows, setRows] = useState(batch.rows);
  const [files, setFiles] = useState<Record<string, QuestionFile>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploads, setUploads] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  const [query, setQuery] = useState("");
  const [media, setMedia] = useState<BulkMediaFilter>("all");
  const [type, setType] = useState("");
  const [status, setStatus] = useState<"" | BulkRowStatus>("");
  const [page, setPage] = useState(1);

  const warning = useUnsavedChangesWarning(rows.length > 0);

  const countStatus = (value: BulkRowStatus) => rows.filter((row) => getBulkRowStatus(row) === value).length;
  const countMedia = (value: BulkMediaFilter) => rows.filter((row) => row.mediaStatus === value).length;
  const readyCount = countStatus("ready");
  const draftCount = countStatus("draft");
  const fixCount = countStatus("fix");
  const types = QUESTION_FORMS[skill].filter((form) => rows.some((row) => row.typeId === form.id));

  const search = query.trim().toLowerCase();
  const visible = rows.filter(
    (row) =>
      (media === "all" || row.mediaStatus === media) &&
      (!type || row.typeId === type) &&
      (!status || getBulkRowStatus(row) === status) &&
      row.title.toLowerCase().includes(search),
  );
  const totalPages = Math.ceil(visible.length / PAGE_SIZE);
  const activePage = Math.max(1, Math.min(page, totalPages));

  const addFiles = (added: QuestionFile[]) =>
    setFiles((current) => ({ ...current, ...Object.fromEntries(added.map((file) => [file.fileId, file])) }));

  const checkRow = async (row: ParsedBulkRow): Promise<BulkUploadRow> => (await checkBulkRows(skill, [row]))[0];

  const replaceRow = (changed: BulkUploadRow) =>
    setRows((current) => current.map((row) => (row.id === changed.id ? changed : row)));

  const changeAudio = async (row: BulkUploadRow, file: QuestionFile | null) => {
    setUploads((count) => count + 1);
    try {
      const changed = await checkRow({ ...row, content: { ...row.content, audioFileId: file?.fileId ?? null } });

      if (file) addFiles([file]);
      replaceRow(changed);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The audio could not be changed.");
    } finally {
      setUploads((count) => count - 1);
    }
  };

  const save = async () => {
    if (fixCount) {
      setStatus("fix");
      setPage(1);
      toast.error(`Fix or remove ${plural(fixCount, "row")} first.`);
      return;
    }

    setIsSaving(true);
    try {
      await createQuestions(
        milestoneId,
        skill,
        rows.map((row) => ({
          type: row.typeId,
          content: row.content,
          correctFeedback: row.correctFeedback,
          incorrectFeedback: row.incorrectFeedback,
          status: getBulkRowStatus(row) === "ready" ? "active" : "draft",
        })),
      );
      keepBulkBatch(null);
      toast.success(
        `${plural(readyCount, "question")} added${draftCount ? `, ${draftCount} saved as draft` : ""}.${
          readyCount ? " Confirm the pass mark before publishing." : ""
        }`,
      );
      router.push(bankRoute);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The questions could not be saved.");
      setIsSaving(false);
    }
  };

  const leaveDialog = (
    <ConfirmActionDialog
      open={warning.warningOpen}
      title="Leave without saving?"
      description="The questions of this file are not in the bank yet."
      confirmLabel="Leave"
      danger
      onCancel={warning.cancelNavigation}
      onConfirm={() => {
        keepBulkBatch(null);
        warning.confirmNavigation();
      }}
    />
  );

  const editing = rows.find((row) => row.id === editingId);

  if (editing) {
    return (
      <>
        <QuestionEditor
          key={editing.id}
          place={place}
          skill={skill}
          bulkRow={{
            typeId: editing.typeId,
            values: {
              content: editing.content,
              correctFeedback: editing.correctFeedback,
              incorrectFeedback: editing.incorrectFeedback,
              files: Object.values(files),
            },
            strip: <BulkPreviewStrip line={editing.line} total={rows.length} fileName={fileName} />,
            onSave: async (values) => {
              const { files: usedFiles, ...changes } = values;
              const changed = await checkRow({ ...editing, ...changes, cellProblems: [] });

              if (changed.invalid.length) return changed.invalid;
              addFiles(usedFiles);
              replaceRow(changed);
              setEditingId(null);
              return [];
            },
            onClose: () => setEditingId(null),
          }}
        />
        {leaveDialog}
      </>
    );
  }

  return (
    <div className="space-y-6">
      <BreadcrumbTrail
        items={[
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: "Skill Editor Hub", href: getSkillHubRoute(milestoneId) },
          { label: `${meta.bankLabel} Question Bank`, href: bankRoute },
          { label: "Bulk Upload Preview" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={bankRoute} label={`${meta.bankLabel} Q.B.`} />
        <ContextBadges place={place} />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-[#1A1C1C] md:text-3xl">
            {meta.bankLabel} Bulk Upload Preview
            <PlayBadge>{readyCount} ready</PlayBadge>
            {draftCount > 0 && <PlayBadge tone="orange">{plural(draftCount, "draft")}</PlayBadge>}
            {fixCount > 0 && <PlayBadge tone="dark">{fixCount} to fix</PlayBadge>}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#41493B]">
            Review the questions from <span className="font-bold text-[#1A1C1C]">{fileName}</span>. Ready ones become
            active, unfinished ones are saved as drafts.{showMedia && " Attach audio and images now or later."}
          </p>
        </div>
        <PillButton tone="forest" disabled={!rows.length || isSaving || uploads > 0} onClick={save}>
          <Upload className="h-4 w-4" />
          {isSaving ? "Saving..." : uploads > 0 ? "Uploading..." : "Publish to Bank"}
        </PillButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PlayStatCard label="Uploaded Questions" value={String(rows.length)} icon={FileCheck2} />
        {showMedia ? (
          <PlayStatCard label="Pending Audio / Image" value={String(countMedia("missing"))} icon={FileAudio} tone="orange" />
        ) : (
          <PlayStatCard label="Question Types" value={String(types.length)} icon={Layers} tone="orange" />
        )}
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#D7DCD0] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <SearchInput
            value={query}
            onChange={(value) => {
              setQuery(value);
              setPage(1);
            }}
            placeholder="Search uploaded questions..."
            className="min-w-[220px] flex-1"
          />
          <div className="flex flex-wrap items-center gap-2">
            {showMedia && (
              <FilterChips
                value={media}
                onChange={(value) => {
                  setMedia(value);
                  setPage(1);
                }}
                options={[
                  { value: "all", label: `All (${rows.length})` },
                  { value: "missing", label: `Needs Media (${countMedia("missing")})` },
                  { value: "uploaded", label: `Media Ready (${countMedia("uploaded")})` },
                ]}
              />
            )}
            <select
              aria-label="Question format"
              value={type}
              onChange={(event) => {
                setType(event.target.value);
                setPage(1);
              }}
              className={SELECT_CLASSES}
            >
              <option value="">All Test Modules</option>
              {types.map((form) => (
                <option key={form.id} value={form.id}>
                  {findQuestionForm(skill, form.id).label}
                </option>
              ))}
            </select>
            <select
              aria-label="Status"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as "" | BulkRowStatus);
                setPage(1);
              }}
              className={SELECT_CLASSES}
            >
              <option value="">All Status</option>
              <option value="ready">Ready ({readyCount})</option>
              <option value="draft">Draft ({draftCount})</option>
              <option value="fix">Fix ({fixCount})</option>
            </select>
          </div>
        </div>
        <BulkUploadTable
          skill={skill}
          rows={visible.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE)}
          files={files}
          showMedia={showMedia}
          disabled={isSaving}
          isUploading={uploads > 0}
          onUploadStart={() => setUploads((count) => count + 1)}
          onUploadEnd={() => setUploads((count) => count - 1)}
          onAudioChange={changeAudio}
          onEdit={(row) => setEditingId(row.id)}
          onDelete={(row) => setRows((current) => current.filter((item) => item.id !== row.id))}
        />
        <TablePager
          page={activePage}
          limit={PAGE_SIZE}
          total={visible.length}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </section>
      {leaveDialog}
    </div>
  );
};

export default BulkUploadPreview;
