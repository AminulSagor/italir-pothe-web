"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import LoadState from "@/app/admin/(pages)/play-and-learn/_components/shared/load-state";
import TablePager from "@/app/admin/(pages)/play-and-learn/_components/shared/table-pager";
import { useDebouncedValue } from "@/app/admin/(pages)/play-and-learn/_hooks/use-debounced-value";
import { useRemoteData } from "@/app/admin/(pages)/play-and-learn/_hooks/use-remote-data";
import ToneBadge from "@/components/UI/badges/tone-badge";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import { CILS_SKILL_META, CILS_SKILLS, getEditSetRoute } from "@/constant/cils-exam.constant";
import { getQuestionSets } from "@/service/cils-exam/question-set.service";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";

import SetTitle from "../bank/set-title";

type SkillFilter = "all" | CilsSkill;

const PAGE_SIZE = 10;

const FILTER_OPTIONS: { value: SkillFilter; label: string }[] = [
  { value: "all", label: "All" },
  ...CILS_SKILLS.map((skill) => ({ value: skill, label: CILS_SKILL_META[skill].label })),
];

const QuestionBankItemsTable = () => {
  const [filter, setFilter] = useState<SkillFilter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search.trim());

  const fetchSets = useCallback(
    () =>
      getQuestionSets({
        skill: filter === "all" ? undefined : filter,
        search: debouncedSearch,
        page,
        limit: PAGE_SIZE,
      }),
    [filter, debouncedSearch, page],
  );
  const { data, error, isLoading, reload } = useRemoteData(fetchSets);

  return (
    <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
      <div className="border-b border-[#EEF1EE] px-5 py-4">
        <h2 className="text-lg font-bold text-[#202420]">Question Bank Items</h2>
        <p className="text-xs text-[#657069]">
          Showing <span className="font-bold text-[#202420]">{data?.pagination.total ?? "–"}</span> matching items
          across all modules.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <SearchInput
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
            placeholder="Search across all Listening, Reading, Writing, and Speaking items..."
            className="w-full max-w-md"
          />
          <FilterChips
            options={FILTER_OPTIONS}
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setPage(1);
            }}
          />
        </div>
      </div>
      {data && !error ? (
        <div aria-busy={isLoading} className={isLoading ? "opacity-60" : undefined}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-[#F7F9F6] text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
                <tr>
                  <th className="px-5 py-3">#</th>
                  <th className="px-5 py-3">Question Title</th>
                  <th className="px-5 py-3">Skill Type</th>
                  <th className="px-5 py-3">Prova</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((item, index) => (
                  <tr key={item.id} className="border-t border-[#EEF1EE] even:bg-[#FAFBF9]">
                    <td className="px-5 py-3 text-xs text-[#657069]">
                      {(data.pagination.page - 1) * PAGE_SIZE + index + 1}
                    </td>
                    <td className="px-5 py-3 font-semibold text-[#202420]">
                      <SetTitle set={item} />
                    </td>
                    <td className="px-5 py-3">
                      <ToneBadge tone={CILS_SKILL_META[item.skill].badgeTone}>
                        {CILS_SKILL_META[item.skill].label}
                      </ToneBadge>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                          item.part === 1 ? "bg-[#EEF0EE] text-[#3A433C]" : "bg-[#FDE2CC] text-[#B45309]"
                        }`}
                      >
                        {item.part}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={getEditSetRoute(item.skill, item.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3DD] px-3 py-1.5 text-xs font-semibold text-[#202420] hover:bg-[#F4F7F4]"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
                {data.items.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#657069]">
                      No questions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <TablePager {...data.pagination} onPageChange={setPage} />
        </div>
      ) : (
        <LoadState error={error} onRetry={reload} />
      )}
    </section>
  );
};

export default QuestionBankItemsTable;
