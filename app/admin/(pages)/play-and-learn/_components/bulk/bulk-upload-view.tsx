"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FileAudio, FileCheck2, Layers, Upload } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import StatCard from "@/components/UI/cards/stat-card";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import {
  getSkillBankRoute,
  getSkillHubRoute,
  PLAY_LEARN_ROUTE,
  PLAY_LEARN_SKILL_META,
} from "@/constant/play-and-learn.constant";
import { BULK_UPLOAD_BATCHES } from "@/mock/play-and-learn/bulk-upload.mock";
import type { BulkRowFilter, BulkRowStatus, BulkUploadRow } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

import { findMilestone, getAreaLabel, getMilestoneLabel } from "../../_utils/milestone-lookup.util";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import BulkUploadTable from "./bulk-upload-table";

interface BulkUploadViewProps {
  milestoneId: string;
  skill: PlayLearnSkill;
}

const BulkUploadView = ({ milestoneId, skill }: BulkUploadViewProps) => {
  const router = useRouter();
  const lookup = findMilestone(milestoneId);
  const meta = PLAY_LEARN_SKILL_META[skill];
  const batch = BULK_UPLOAD_BATCHES[skill];
  const showAudio = skill === "listening";

  const [rows, setRows] = useState<BulkUploadRow[]>(batch.rows);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<BulkRowFilter>("all");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | BulkRowStatus>("all");

  const pendingAudio = rows.filter((row) => !row.audioFile).length;
  const readyCount = rows.filter((row) => row.status === "ready").length;
  const draftCount = rows.length - readyCount;

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return rows.filter(
      (row) =>
        (filter === "all" || (filter === "needs-audio" ? !row.audioFile : Boolean(row.audioFile))) &&
        (moduleFilter === "all" || row.module === moduleFilter) &&
        (statusFilter === "all" || row.status === statusFilter) &&
        (!normalized || row.title.toLowerCase().includes(normalized)),
    );
  }, [rows, query, filter, moduleFilter, statusFilter]);

  if (!lookup) return null;

  const { region, milestone } = lookup;

  const patchRow = (id: string, patch: Partial<BulkUploadRow>) =>
    setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));

  const handlePublish = () => {
    const draftNote = draftCount > 0 ? `, ${draftCount} saved as drafts` : "";
    toast.success(`${readyCount} questions published to the ${meta.bankLabel.toLowerCase()} bank${draftNote}`);
    router.push(getSkillBankRoute(milestoneId, skill));
  };

  return (
    <div className="space-y-6">
      <BreadcrumbTrail
        items={[
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: "Skill Editor Hub", href: getSkillHubRoute(milestoneId) },
          { label: `${meta.bankLabel} Question Bank`, href: getSkillBankRoute(milestoneId, skill) },
          { label: "Bulk Upload Preview" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={getSkillBankRoute(milestoneId, skill)} label={`${meta.bankLabel} Q.B.`} />
        <ContextBadges area={getAreaLabel(region)} milestone={getMilestoneLabel(milestone)} />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex flex-wrap items-center gap-2 text-2xl font-bold text-[#202420] md:text-3xl">
            {meta.bankLabel} Bulk Upload Preview
            {showAudio ? (
              <ToneBadge tone="orange">{draftCount} drafts pending audio</ToneBadge>
            ) : (
              <ToneBadge tone="lime">{readyCount} formats validated</ToneBadge>
            )}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#657069]">
            Review parsed questions from <span className="font-bold text-[#202420]">{batch.fileName}</span>.{" "}
            {showAudio
              ? "Attach audio files per row now or save all as drafts to batch-assign audio later."
              : "Review all parsed question formats before saving into the milestone bank."}
          </p>
        </div>
        <button
          type="button"
          onClick={handlePublish}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
        >
          <Upload className="h-4 w-4" />
          Publish to Bank
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {showAudio ? (
          <>
            <StatCard label="Uploaded Questions" value={String(rows.length)} icon={FileCheck2} />
            <StatCard label="Pending Audio" value={String(pendingAudio)} icon={FileAudio} tone="orange" />
          </>
        ) : (
          <>
            <StatCard
              label={`${meta.label} Question Types`}
              value={String(new Set(rows.map((row) => row.typeId)).size)}
              icon={Layers}
            />
            <StatCard label="Total Parsed Batch Items" value={`${readyCount} Ready`} icon={FileCheck2} tone="orange" />
          </>
        )}
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <SearchInput value={query} onChange={setQuery} placeholder="Search uploaded questions..." className="min-w-[220px] flex-1" />
          <div className="flex flex-wrap items-center gap-2">
            {showAudio && (
              <FilterChips
                value={filter}
                onChange={setFilter}
                options={[
                  { value: "all", label: `All (${rows.length})` },
                  { value: "needs-audio", label: `Needs Audio (${pendingAudio})` },
                  { value: "audio-ready", label: `Audio Ready (${rows.length - pendingAudio})` },
                ]}
              />
            )}
            <select
              value={moduleFilter}
              onChange={(event) => setModuleFilter(event.target.value)}
              className="h-8 rounded-full border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#202420] outline-none"
            >
              <option value="all">Test Module: All ({rows.length})</option>
              {Array.from(new Set(rows.map((row) => row.module))).map((module) => (
                <option key={module} value={module}>
                  {module}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(event) => {
                const value = event.target.value;
                setStatusFilter(value === "ready" || value === "draft" ? value : "all");
              }}
              className="h-8 rounded-full border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#202420] outline-none"
            >
              <option value="all">Status: All ({rows.length})</option>
              <option value="ready">Ready ({readyCount})</option>
              <option value="draft">Draft ({draftCount})</option>
            </select>
          </div>
        </div>
        <BulkUploadTable
          milestoneId={milestoneId}
          skill={skill}
          rows={visible}
          showAudio={showAudio}
          onAttachAudio={(row) => {
            patchRow(row.id, { audioFile: `row_${row.id}_clip.mp3`, status: "ready" });
            toast.success("Audio attached");
          }}
          onRemoveAudio={(row) => patchRow(row.id, { audioFile: undefined, status: "draft" })}
          onDelete={(row) => {
            setRows((current) => current.filter((item) => item.id !== row.id));
            toast.success("Row removed from this batch");
          }}
        />
        <div className="px-5 py-4 text-xs text-[#657069]">
          Showing {visible.length} of {rows.length} draft items
        </div>
      </section>
    </div>
  );
};

export default BulkUploadView;
