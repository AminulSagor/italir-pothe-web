"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { CirclePlus, FileUp } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import StatCard from "@/components/UI/cards/stat-card";
import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";
import FilterChips from "@/components/UI/filters/filter-chips";
import PageHeader from "@/components/UI/headers/page-header";
import SearchInput from "@/components/UI/inputs/search-input";
import {
  CILS_QUESTION_BANK_ROUTE,
  CILS_SKILL_META,
  getSkillEditorRoute,
} from "@/constant/cils-exam.constant";
import type {
  BulkImportConfig,
  SkillBankConfig,
  SkillBankRow,
} from "@/types/cils-exam/question-bank.type";

import BulkImportDialog from "./bulk-import-dialog";
import SkillBankTable from "./skill-bank-table";

interface SkillBankViewProps {
  config: SkillBankConfig;
  bulkConfig: BulkImportConfig;
}

const statTones = ["lime", "gray", "orange"] as const;

const SkillBankView = ({ config, bulkConfig }: SkillBankViewProps) => {
  const [rows, setRows] = useState(config.rows);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<SkillBankRow | null>(null);
  const meta = CILS_SKILL_META[config.skill];

  const visibleRows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return rows.filter(
      (row) =>
        (typeFilter === "all" || row.type === typeFilter) &&
        (!query || `${row.title} ${row.type}`.toLowerCase().includes(query)),
    );
  }, [rows, search, typeFilter]);

  const confirmDelete = () => {
    if (!pendingDelete) return;

    setRows((current) => current.filter((row) => row.id !== pendingDelete.id));
    setPendingDelete(null);
    toast.success("Item deleted");
  };

  return (
    <div className="space-y-6">
      <p className="text-xs text-[#657069]">
        CILS Question Bank <span className="mx-1">›</span>
        <span className="font-semibold text-[#2E5A12]">{meta.label} Bank</span>
      </p>

      <PageHeader
        backHref={CILS_QUESTION_BANK_ROUTE}
        title={config.title}
        badge={<ToneBadge tone="lime">{config.totalLabel}</ToneBadge>}
        description={config.description}
        actions={
          <>
            <button
              type="button"
              onClick={() => setIsBulkOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#B5F27A] px-5 text-sm font-semibold text-[#1F3D0C] hover:bg-[#A3E665]"
            >
              <FileUp className="h-4 w-4" />
              {config.uploadLabel}
            </button>
            <Link
              href={getSkillEditorRoute(config.skill)}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
            >
              <CirclePlus className="h-4 w-4" />
              {config.addLabel}
            </Link>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        {config.stats.map((stat, index) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            icon={meta.icon}
            tone={statTones[index] ?? "lime"}
          />
        ))}
      </div>

      <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF1EE] px-5 py-4">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder={config.searchPlaceholder}
            className="w-full max-w-md"
          />
          <FilterChips
            value={typeFilter}
            onChange={setTypeFilter}
            options={[
              { value: "all", label: "All" },
              ...config.typeFilters.map((type) => ({ value: type, label: type })),
            ]}
          />
        </div>
        <SkillBankTable config={config} rows={visibleRows} onDelete={setPendingDelete} />
      </section>

      <BulkImportDialog
        open={isBulkOpen}
        config={bulkConfig}
        onClose={() => setIsBulkOpen(false)}
      />

      <ConfirmActionDialog
        open={Boolean(pendingDelete)}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        title="Delete question item?"
        description={`"${pendingDelete?.title ?? ""}" will be removed from the ${meta.label.toLowerCase()} bank.`}
        confirmLabel="Delete"
        danger
      />
    </div>
  );
};

export default SkillBankView;
