"use client";

import Link from "next/link";
import {
  BadgeCheck,
  ChevronDown,
  CirclePause,
  CirclePlay,
  Languages,
  Pencil,
} from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import FilterChips from "@/components/UI/filters/filter-chips";
import SearchInput from "@/components/UI/inputs/search-input";
import PaginationBar from "@/components/UI/tables/pagination-bar";
import { formatEuro } from "@/utils/currency.util";

import type {
  PackageStatusFilter,
  PackageTrackFilter,
} from "../../_hooks/use-credit-packages";
import type { CreditPackageRow } from "../../_utils/credit-packages.util";

interface PackagesTableProps {
  rows: CreditPackageRow[];
  counts: { all: number; cefr: number; cils: number };
  track: PackageTrackFilter;
  onTrackChange: (value: PackageTrackFilter) => void;
  status: PackageStatusFilter;
  onStatusChange: (value: PackageStatusFilter) => void;
  search: string;
  onSearchChange: (value: string) => void;
  onToggleActive: (row: CreditPackageRow) => void;
}

const headers = [
  "Package / Tier",
  "Track",
  "Threshold",
  "Base Rate",
  "Discount",
  "Package Price",
  "Status",
];

const PackagesTable = ({
  rows,
  counts,
  track,
  onTrackChange,
  status,
  onStatusChange,
  search,
  onSearchChange,
  onToggleActive,
}: PackagesTableProps) => {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#DCE5D6] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <FilterChips<PackageTrackFilter>
          options={[
            { value: "all", label: `All Packages (${counts.all})` },
            { value: "cefr", label: `CEFR Tiers (${counts.cefr})` },
            { value: "cils", label: `CILS Tiers (${counts.cils})` },
          ]}
          value={track}
          onChange={onTrackChange}
        />
        <div className="flex flex-wrap items-center gap-2">
          <SearchInput
            value={search}
            onChange={onSearchChange}
            placeholder="Search tier, track, or credits..."
            className="w-64"
          />
          <label className="relative flex h-10 items-center rounded-full border border-[#DDE3DD] bg-white focus-within:border-[#2E5A12]">
            <span className="sr-only">Package status</span>
            <select
              value={status}
              onChange={(event) =>
                onStatusChange(event.target.value as PackageStatusFilter)
              }
              className="h-full appearance-none rounded-full bg-transparent pl-4 pr-9 text-sm font-semibold text-[#202420] outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-[#657069]" />
          </label>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead>
            <tr className="border-y border-[#EEF1EE] bg-[#F5F7F4] text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
              {headers.map((header) => (
                <th key={header} className="px-5 py-3">
                  {header}
                </th>
              ))}
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-[#EEF1EE]">
                <td className="px-5 py-3 font-semibold text-[#202420]">{row.name}</td>
                <td className="px-5 py-3">
                  {row.program === "cefr" ? (
                    <ToneBadge tone="orange" icon={<Languages className="h-3 w-3" />}>
                      CEFR
                    </ToneBadge>
                  ) : (
                    <ToneBadge tone="lime" icon={<BadgeCheck className="h-3 w-3" />}>
                      CILS
                    </ToneBadge>
                  )}
                </td>
                <td className="px-5 py-3 text-xs font-semibold text-[#202420]">
                  {row.minCredits}+ Credits
                </td>
                <td className="px-5 py-3 text-[#3A433C]">{formatEuro(row.basePrice)}</td>
                <td className="px-5 py-3">
                  <p className="text-xs font-bold text-[#2E5A12]">{row.discount}% off</p>
                  <p className="text-xs text-[#657069]">
                    {formatEuro(row.unitPrice)} / credit
                  </p>
                </td>
                <td className="px-5 py-3">
                  <p className="font-bold text-[#202420]">{formatEuro(row.total)}</p>
                  <p className="text-xs text-[#3F7A12]">Save {formatEuro(row.savings)}</p>
                </td>
                <td className="px-5 py-3">
                  <ToneBadge
                    tone={row.active ? "lime" : "gray"}
                    icon={<span className="h-1.5 w-1.5 rounded-full bg-current" />}
                  >
                    {row.active ? "Active" : "Paused"}
                  </ToneBadge>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleActive(row)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#DDE3DD] bg-[#F5F7F4] px-3 text-xs font-bold text-[#202420] hover:bg-[#EAEEE8]"
                    >
                      {row.active ? (
                        <CirclePause className="h-3.5 w-3.5" />
                      ) : (
                        <CirclePlay className="h-3.5 w-3.5" />
                      )}
                      {row.active ? "Pause" : "Resume"}
                    </button>
                    <Link
                      href={`/admin/subscription-hub/created-packages/${row.program}-pricing`}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#C8F5A0] px-3 text-xs font-bold text-[#2E5A12] hover:bg-[#B5EC85]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-10 text-center text-sm text-[#657069]">
                  No packages match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PaginationBar
        page={1}
        totalPages={1}
        summary={`Showing ${rows.length ? 1 : 0}–${rows.length} of ${rows.length} results · Page 1 of 1`}
        onPageChange={() => undefined}
      />
    </section>
  );
};

export default PackagesTable;
