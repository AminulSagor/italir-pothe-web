"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CircleCheck, FilePenLine, FileUp, Lock, Plus, Rocket, Settings, TriangleAlert } from "lucide-react";

import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import {
  getBulkUploadRoute,
  getCreateQuestionRoute,
  getSkillHubRoute,
  PLAY_LEARN_ROUTE,
  PLAY_LEARN_SKILL_META,
} from "@/constant/play-and-learn.constant";
import {
  deleteQuestion,
  getSkillQuestions,
  publishSkill,
  setPassMark,
} from "@/service/play-and-learn/play-and-learn.service";
import type { BankStatusFilter, PlayLearnSkill, QuestionRow, SkillTrail } from "@/types/play-and-learn/question-bank.type";

import { QUESTION_FORMS } from "../../_forms";
import { useDebouncedValue } from "../../_hooks/use-debounced-value";
import { useMilestonePlace } from "../../_hooks/use-milestone-place";
import { useRemoteData } from "../../_hooks/use-remote-data";
import { keepBulkBatch } from "../../_utils/bulk-batch.util";
import { getAreaLabel, getMilestoneLabel } from "../../_utils/milestone-lookup.util";
import CsvImportDialog from "../bulk/csv-import-dialog";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import LoadState from "../shared/load-state";
import { PillButton, PillLink } from "../shared/pill-button";
import PlayStatCard from "../shared/play-stat-card";
import TablePager from "../shared/table-pager";
import PassGoalDialog from "./pass-goal-dialog";
import SkillQuestionTable from "./skill-question-table";

const PAGE_SIZE = 6;

interface SkillBankViewProps {
  milestoneId: string;
  skill: PlayLearnSkill;
}

const getNotice = (trail: SkillTrail) => {
  if (!trail.passMarkConfirmed) {
    return { label: trail.publishedAt ? "Pass mark required" : "Draft · Pass mark required", waiting: true };
  }
  if (trail.hasUnpublishedChanges) {
    return { label: trail.publishedAt ? "Unpublished changes" : "Draft · Ready to publish", waiting: true };
  }
  return { label: `Published · ${trail.publishedPassMark}/${trail.publishedCount} to pass`, waiting: false };
};

const SkillBankView = ({ milestoneId, skill }: SkillBankViewProps) => {
  const router = useRouter();
  const meta = PLAY_LEARN_SKILL_META[skill];
  const types = QUESTION_FORMS[skill];

  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState<BankStatusFilter>("all");
  const [page, setPage] = useState(1);
  const search = useDebouncedValue(query.trim());

  const [importOpen, setImportOpen] = useState(false);
  const [passGoalOpen, setPassGoalOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<QuestionRow | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const place = useMilestonePlace(milestoneId);
  const bank = useRemoteData(
    useCallback(
      () =>
        getSkillQuestions(milestoneId, skill, {
          search,
          type,
          status: status === "all" ? undefined : status,
          page,
          limit: PAGE_SIZE,
        }),
      [milestoneId, skill, search, type, status, page],
    ),
  );

  if (!place.data || !bank.data) {
    return (
      <LoadState
        error={place.error ?? bank.error}
        onRetry={() => {
          void place.reload();
          void bank.reload();
        }}
      />
    );
  }

  const { region, milestone } = place.data;
  const { trail, stats, items, pagination } = bank.data;

  /** Runs one change, then shows the newest numbers even when it was refused. */
  const save = async (change: () => Promise<unknown>, message: string) => {
    setIsSaving(true);
    try {
      await change();
      toast.success(message);
      return true;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
      return false;
    } finally {
      await bank.reload();
      setIsSaving(false);
    }
  };

  const openPassGoal = () => {
    if (!trail.activeCount) {
      toast.error("Add active questions before setting a pass mark.");
      return;
    }
    setPassGoalOpen(true);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;

    const isLastOnPage = items.length === 1 && page > 1;
    const deleted = await save(() => deleteQuestion(pendingDelete.id), "Question deleted");

    setPendingDelete(null);
    if (deleted && isLastOnPage) setPage(page - 1);
  };

  return (
    <div className="space-y-6">
      <BreadcrumbTrail
        items={[
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: "Skill Editor Hub", href: getSkillHubRoute(milestoneId) },
          { label: `${meta.label} Question Bank` },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={getSkillHubRoute(milestoneId)} label="Skill Q.B." />
        <ContextBadges place={place.data} notice={getNotice(trail)} />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-[280px] flex-1">
          <h1 className="text-2xl font-bold text-[#1A1C1C] md:text-[26px]">
            Play & Learn — {meta.bankLabel} Question Bank
          </h1>
          <p className="mt-1 max-w-xl text-sm text-[#41493B]">{meta.bankDescription}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PillButton tone="yellow" size="sm" disabled={isSaving} onClick={openPassGoal}>
            {trail.passMarkConfirmed ? <CircleCheck className="h-4 w-4" /> : <TriangleAlert className="h-4 w-4" />}
            Pass Mark{trail.passMarkConfirmed && ` ${trail.passMark}/${trail.activeCount}`}
            <Settings className="h-3.5 w-3.5" />
          </PillButton>
          <PillButton tone="lime" size="sm" onClick={() => setImportOpen(true)}>
            <FileUp className="h-4 w-4" />
            Bulk
          </PillButton>
          <PillLink size="sm" href={getCreateQuestionRoute(milestoneId, skill)}>
            <Plus className="h-4 w-4" />
            Question
          </PillLink>
          <PillButton
            tone="light"
            size="sm"
            disabled={!trail.canPublish || isSaving}
            onClick={() => save(() => publishSkill(milestoneId, skill), `${meta.label} published to learners`)}
          >
            {trail.canPublish ? <Rocket className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            Publish Trail
          </PillButton>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PlayStatCard
          label={meta.totalLabel}
          value={String(stats.total)}
          caption={`Across ${types.length} quiz modules`}
          icon={meta.icon}
        />
        <PlayStatCard
          label="Drafts"
          value={String(stats.drafts)}
          caption={meta.draftCaption}
          icon={FilePenLine}
          tone="orange"
        />
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#D7DCD0] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <SearchInput
            value={query}
            onChange={(value) => {
              setQuery(value.slice(0, 120));
              setPage(1);
            }}
            placeholder={meta.searchPlaceholder}
            className="min-w-[240px] flex-1"
          />
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Question format"
              value={type}
              onChange={(event) => {
                setType(event.target.value);
                setPage(1);
              }}
              className="h-9 rounded-full border border-[#D7DCD0] bg-white px-3 text-xs font-bold text-[#1A1C1C] outline-none"
            >
              <option value="">All Test Modules</option>
              {types.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <FilterChips
              value={status}
              onChange={(value) => {
                setStatus(value);
                setPage(1);
              }}
              options={[
                { value: "all", label: "All Status" },
                { value: "active", label: "Active" },
                { value: "draft", label: "Draft" },
              ]}
            />
          </div>
        </div>
        {bank.error ? (
          <LoadState error={bank.error} onRetry={bank.reload} />
        ) : (
          <div className={bank.isLoading ? "opacity-60" : ""}>
            <SkillQuestionTable
              milestoneId={milestoneId}
              mediaLabel={meta.mediaLabel}
              rows={items}
              offset={(pagination.page - 1) * PAGE_SIZE}
              onDelete={setPendingDelete}
            />
            <TablePager {...pagination} onPageChange={setPage} />
          </div>
        )}
      </section>

      {importOpen && (
        <CsvImportDialog
          milestoneId={milestoneId}
          skill={skill}
          milestoneTitle={milestone.title}
          onClose={() => setImportOpen(false)}
          onImport={(batch) => {
            keepBulkBatch(batch);
            router.push(getBulkUploadRoute(milestoneId, skill));
          }}
        />
      )}

      {passGoalOpen && (
        <PassGoalDialog
          subtitle={`${getAreaLabel(region)} — ${getMilestoneLabel(milestone)}`}
          trail={trail}
          isSaving={isSaving}
          onClose={() => setPassGoalOpen(false)}
          onSave={async (passMark) => {
            await save(() => setPassMark(milestoneId, skill, passMark), "Pass mark saved");
            setPassGoalOpen(false);
          }}
        />
      )}

      <ConfirmActionDialog
        open={pendingDelete !== null}
        title="Delete this question?"
        description={`"${pendingDelete?.title ?? ""}" will be deleted.${
          pendingDelete?.isPublished ? " Learners keep it until you publish again." : ""
        }`}
        confirmLabel="Delete"
        danger
        isSubmitting={isSaving}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default SkillBankView;
