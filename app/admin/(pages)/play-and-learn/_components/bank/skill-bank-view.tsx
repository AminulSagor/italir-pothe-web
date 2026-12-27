"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FilePlus2, FileUp, Lock, Plus, Rocket, TriangleAlert } from "lucide-react";

import StatCard from "@/components/UI/cards/stat-card";
import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import PaginationBar from "@/components/UI/tables/pagination-bar";
import {
  getBulkUploadRoute,
  getCreateQuestionRoute,
  getSkillHubRoute,
  PLAY_LEARN_ROUTE,
  PLAY_LEARN_SKILL_META,
} from "@/constant/play-and-learn.constant";
import { SKILL_BANK_QUESTIONS, SKILL_BANK_STATS } from "@/mock/play-and-learn/skill-bank.mock";
import type { BankStatusFilter, PlayLearnSkill, SkillQuestionRow } from "@/types/play-and-learn/question-bank.type";

import { usePaginated } from "../../_hooks/use-paginated";
import { getQuestionTypes } from "../../_utils/question-types.util";
import { findMilestone, getAreaLabel, getMilestoneLabel } from "../../_utils/milestone-lookup.util";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import ContextBadges from "../shared/context-badges";
import PassGoalDialog from "./pass-goal-dialog";
import SkillQuestionTable from "./skill-question-table";

interface SkillBankViewProps {
  milestoneId: string;
  skill: PlayLearnSkill;
}

const SkillBankView = ({ milestoneId, skill }: SkillBankViewProps) => {
  const lookup = findMilestone(milestoneId);
  const meta = PLAY_LEARN_SKILL_META[skill];
  const stats = SKILL_BANK_STATS[skill];
  const types = getQuestionTypes(skill);

  const [rows, setRows] = useState<SkillQuestionRow[]>(SKILL_BANK_QUESTIONS[skill]);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [status, setStatus] = useState<BankStatusFilter>("all");
  const [passGoalOpen, setPassGoalOpen] = useState(false);
  const [passMark, setPassMark] = useState<number | null>(null);
  const [pendingDelete, setPendingDelete] = useState<SkillQuestionRow | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return rows.filter(
      (row) =>
        (status === "all" || row.status === status) &&
        (typeFilter === "all" || row.typeId === typeFilter) &&
        (!normalized || row.title.toLowerCase().includes(normalized)),
    );
  }, [rows, query, status, typeFilter]);

  const { page, setPage, totalPages, pageItems, start, summary } = usePaginated(filtered, 6);

  if (!lookup) return null;

  const { region, milestone } = lookup;
  const trailTotal = rows.length;

  const confirmDelete = () => {
    if (!pendingDelete) return;
    setRows((current) => current.filter((row) => row.id !== pendingDelete.id));
    setPassMark(null);
    toast.success("Question removed. Re-confirm the pass mark to publish.");
    setPendingDelete(null);
  };

  return (
    <div className="space-y-6">
      <BreadcrumbTrail
        items={[
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: "Skill Editor Hub", href: getSkillHubRoute(milestoneId) },
          { label: `${meta.bankLabel} Question Bank` },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={getSkillHubRoute(milestoneId)} label="Skill Q.B." />
        <ContextBadges
          area={getAreaLabel(region)}
          milestone={getMilestoneLabel(milestone)}
          draftNotice={passMark ? undefined : "Draft · Pass mark required"}
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#202420] md:text-3xl">
            Play & Learn — {meta.bankLabel} Question Bank
          </h1>
          <p className="mt-1 max-w-xl text-sm text-[#657069]">{meta.bankDescription}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPassGoalOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border-2 border-[#202420] bg-[#F7D44C] px-4 text-xs font-bold text-[#202420]"
          >
            <TriangleAlert className="h-3.5 w-3.5" />
            {passMark ? `Pass Mark ${passMark}/${trailTotal}` : "Pass Mark"}
          </button>
          <Link
            href={getBulkUploadRoute(milestoneId, skill)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border-2 border-[#2E5A12] bg-[#C8F5A0] px-4 text-xs font-bold text-[#2E5A12]"
          >
            <FileUp className="h-3.5 w-3.5" />
            Bulk
          </Link>
          <Link
            href={getCreateQuestionRoute(milestoneId, skill)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#2E5A12] px-4 text-xs font-bold text-white hover:bg-[#244A0D]"
          >
            <Plus className="h-3.5 w-3.5" />
            Question
          </Link>
          <button
            type="button"
            disabled={!passMark}
            onClick={() => toast.success(`${meta.bankLabel} trail published to learners`)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DDE3DD] bg-white px-4 text-xs font-bold text-[#202420] disabled:cursor-not-allowed disabled:text-[#9AA39C]"
          >
            {passMark ? <Rocket className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            Publish Trail
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <StatCard
          label={`Total ${meta.label} Questions`}
          value={String(stats.total)}
          caption={stats.totalCaption}
          icon={meta.icon}
        />
        <StatCard label="Drafts" value={String(stats.drafts)} caption={stats.draftsCaption} icon={FilePlus2} tone="orange" />
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <SearchInput value={query} onChange={setQuery} placeholder="Search by question title..." className="min-w-[240px] flex-1" />
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={typeFilter}
              onChange={(event) => {
                setTypeFilter(event.target.value);
                setPage(1);
              }}
              className="h-8 rounded-full border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#202420] outline-none"
            >
              <option value="all">All Test Modules</option>
              {types.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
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
        <SkillQuestionTable
          milestoneId={milestoneId}
          skill={skill}
          mediaLabel={meta.mediaLabel}
          rows={pageItems}
          offset={start}
          onDelete={setPendingDelete}
        />
        <PaginationBar page={page} totalPages={totalPages} summary={summary} onPageChange={setPage} />
      </section>

      {passGoalOpen && (
        <PassGoalDialog
          open
          subtitle={`${getAreaLabel(region)} — ${getMilestoneLabel(milestone)}`}
          total={trailTotal}
          initialRequired={passMark ?? Math.round(trailTotal * 0.7)}
          onClose={() => setPassGoalOpen(false)}
          onSave={(required) => {
            setPassMark(required);
            setPassGoalOpen(false);
            toast.success("Pass mark saved. Publishing is unlocked.");
          }}
        />
      )}

      <ConfirmActionDialog
        open={pendingDelete !== null}
        title="Delete this question?"
        description={`"${pendingDelete?.title ?? ""}" will be removed from the ${meta.bankLabel.toLowerCase()} trail.`}
        confirmLabel="Delete"
        danger
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default SkillBankView;
