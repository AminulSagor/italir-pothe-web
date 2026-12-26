"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import { CILS_SKILL_META, getSkillEditorRoute } from "@/constant/cils-exam.constant";
import type { CilsSkill, QuestionBankItem } from "@/types/cils-exam/question-bank.type";

type SkillFilter = "all" | CilsSkill;

const filterOptions: { value: SkillFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "listening", label: "Listening" },
  { value: "reading", label: "Reading" },
  { value: "writing", label: "Writing" },
  { value: "speaking", label: "Speaking" },
];

interface QuestionBankItemsTableProps {
  items: QuestionBankItem[];
}

const QuestionBankItemsTable = ({ items }: QuestionBankItemsTableProps) => {
  const [filter, setFilter] = useState<SkillFilter>("all");
  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter(
      (item) =>
        (filter === "all" || item.skill === filter) &&
        (!query || item.title.toLowerCase().includes(query)),
    );
  }, [filter, items, search]);

  return (
    <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
      <div className="border-b border-[#EEF1EE] px-5 py-4">
        <h2 className="text-lg font-bold text-[#202420]">Question Bank Items</h2>
        <p className="text-xs text-[#657069]">
          Showing <span className="font-bold text-[#202420]">{rows.length}</span> matching
          items across all modules.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search across all Listening, Reading, Writing, and Speaking items..."
            className="w-full max-w-md"
          />
          <FilterChips options={filterOptions} value={filter} onChange={setFilter} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[#F7F9F6] text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
            <tr>
              <th className="px-5 py-3">#</th>
              <th className="px-5 py-3">Question Text</th>
              <th className="px-5 py-3">Skill Type</th>
              <th className="px-5 py-3">Prova</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item, index) => (
              <tr key={item.id} className="border-t border-[#EEF1EE] even:bg-[#FAFBF9]">
                <td className="px-5 py-3 text-xs text-[#657069]">{index + 1}</td>
                <td className="px-5 py-3 font-semibold text-[#202420]">{item.title}</td>
                <td className="px-5 py-3">
                  <ToneBadge tone={CILS_SKILL_META[item.skill].badgeTone}>
                    {CILS_SKILL_META[item.skill].label}
                  </ToneBadge>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      item.prova === 1 ? "bg-[#EEF0EE] text-[#3A433C]" : "bg-[#FDE2CC] text-[#B45309]"
                    }`}
                  >
                    {item.prova}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <Link
                    href={getSkillEditorRoute(item.skill)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3DD] px-3 py-1.5 text-xs font-semibold text-[#202420] hover:bg-[#F4F7F4]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Manage
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default QuestionBankItemsTable;
