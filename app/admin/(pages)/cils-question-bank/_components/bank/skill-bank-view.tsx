"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { CirclePlus, FileUp } from "lucide-react";

import LoadState from "@/app/admin/(pages)/play-and-learn/_components/shared/load-state";
import { useDebouncedValue } from "@/app/admin/(pages)/play-and-learn/_hooks/use-debounced-value";
import { useRemoteData } from "@/app/admin/(pages)/play-and-learn/_hooks/use-remote-data";
import ToneBadge from "@/components/UI/badges/tone-badge";
import StatCard from "@/components/UI/cards/stat-card";
import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import FilterChips from "@/components/UI/filters/filter-chips";
import PageHeader from "@/components/UI/headers/page-header";
import SearchInput from "@/components/UI/inputs/search-input";
import { CILS_QUESTION_BANK_ROUTE, CILS_SKILL_META, getNewSetRoute } from "@/constant/cils-exam.constant";
import { deleteQuestionSet, getQuestionSets, getQuestionSetStats } from "@/service/cils-exam/question-set.service";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type { CilsPart, QuestionSetRow } from "@/types/cils-exam/question-set.type";

import { countLabel, PART_LABELS, SKILL_BANK_TEXT, sumParts } from "../../_utils/skill-bank.util";
import ListeningImportDialog from "./listening-import-dialog";
import SetImportDialog from "./set-import-dialog";
import SkillBankTable from "./skill-bank-table";

const STAT_TONES = ["lime", "gray", "orange"] as const;
const PAGE_SIZE = 10;

type PartFilter = "all" | "1" | "2";

const SkillBankView = ({ skill }: { skill: CilsSkill }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<PartFilter>("all");
  const [page, setPage] = useState(1);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<QuestionSetRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const debouncedSearch = useDebouncedValue(search.trim());

  const fetchSets = useCallback(
    () =>
      getQuestionSets({
        skill,
        part: filter === "all" ? undefined : (Number(filter) as CilsPart),
        search: debouncedSearch,
        page,
        limit: PAGE_SIZE,
      }),
    [skill, filter, debouncedSearch, page],
  );
  const sets = useRemoteData(fetchSets);
  const stats = useRemoteData(getQuestionSetStats);

  const text = SKILL_BANK_TEXT[skill];
  const meta = CILS_SKILL_META[skill];
  const parts = stats.data?.find((item) => item.skill === skill)?.parts;
  const countKey = text.countsQuestions ? "questions" : "sets";
  const counts = parts && [sumParts(parts, countKey), ...parts.map((part) => part[countKey])];

  const refresh = () => {
    void sets.reload();
    void stats.reload();
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;

    setIsDeleting(true);
    try {
      await deleteQuestionSet(pendingDelete.id);
      toast.success("Question deleted");
      setPendingDelete(null);
      if (sets.data?.items.length === 1 && page > 1) {
        setPage(page - 1);
        void stats.reload();
      } else refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The question could not be deleted.");
    }
    setIsDeleting(false);
  };

  const ImportDialog = skill === "listening" ? ListeningImportDialog : SetImportDialog;

  return (
    <div className="space-y-6">
      <p className="text-xs text-[#657069]">
        CILS Question Bank <span className="mx-1">›</span>
        <span className="font-semibold text-[#2E5A12]">{meta.label} Bank</span>
      </p>

      <PageHeader
        backHref={CILS_QUESTION_BANK_ROUTE}
        title={text.title}
        badge={parts && <ToneBadge tone="lime">{countLabel(sumParts(parts, "sets"), "Item")}</ToneBadge>}
        description={text.description}
        actions={
          <>
            <button
              type="button"
              onClick={() => setIsBulkOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#B5F27A] px-5 text-sm font-semibold text-[#1F3D0C] hover:bg-[#A3E665]"
            >
              <FileUp className="h-4 w-4" />
              {text.uploadLabel}
            </button>
            <Link
              href={getNewSetRoute(skill, filter === "2" ? 2 : 1)}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold !text-white hover:bg-[#244A0D]"
            >
              <CirclePlus className="h-4 w-4" />
              {text.addLabel}
            </Link>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        {text.statLabels.map((label, index) => (
          <StatCard
            key={label}
            label={label}
            value={counts ? String(counts[index]) : "–"}
            icon={meta.icon}
            tone={STAT_TONES[index]}
          />
        ))}
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF1EE] px-5 py-4">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Search by question title or type..."
            className="w-full max-w-md"
          />
          <FilterChips<PartFilter>
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setPage(1);
            }}
            options={[
              { value: "all", label: "All" },
              { value: "1", label: PART_LABELS[skill][1] },
              { value: "2", label: PART_LABELS[skill][2] },
            ]}
          />
        </div>
        {sets.data && !sets.error ? (
          <div aria-busy={sets.isLoading} className={sets.isLoading ? "opacity-60" : undefined}>
            <SkillBankTable text={text} data={sets.data} onPageChange={setPage} onDelete={setPendingDelete} />
          </div>
        ) : (
          <LoadState error={sets.error} onRetry={refresh} />
        )}
      </section>

      {isBulkOpen && (
        <ImportDialog skill={skill} onClose={() => setIsBulkOpen(false)} onImported={refresh} />
      )}

      <ConfirmActionDialog
        open={Boolean(pendingDelete)}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        isSubmitting={isDeleting}
        title="Delete question item?"
        description={`"${pendingDelete?.title || "No title yet"}" will be removed from the ${meta.label.toLowerCase()} bank.`}
        confirmLabel="Delete"
        danger
      />
    </div>
  );
};

export default SkillBankView;
