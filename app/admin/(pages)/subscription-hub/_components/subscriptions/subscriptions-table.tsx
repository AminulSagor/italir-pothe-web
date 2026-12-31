"use client";

import { Sheet } from "lucide-react";

import InitialsAvatar from "@/components/UI/avatars/initials-avatar";
import ToneBadge from "@/components/UI/badges/tone-badge";
import Button from "@/components/UI/buttons/button";
import SearchInput from "@/components/UI/inputs/search-input";
import PaginationBar from "@/components/UI/tables/pagination-bar";
import { formatEuro } from "@/utils/currency.util";
import type { Subscriber } from "@/types/subscription-hub/subscription.type";

import {
  subscriptionAvatarTone,
  subscriptionStatusLabel,
  subscriptionStatusTone,
} from "../../_utils/subscription-status.util";

interface SubscriptionsTableProps {
  rows: Subscriber[];
  isLoading: boolean;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  search: string;
  onSearchChange: (value: string) => void;
  onManage: (subscriber: Subscriber) => void;
  onDownload: () => void;
}

const headers = [
  "Subscriber",
  "Test Credits",
  "Billing Amount",
  "Payment Method",
  "Status",
];

const SubscriptionsTable = ({
  rows,
  isLoading,
  page,
  pageSize,
  total,
  onPageChange,
  search,
  onSearchChange,
  onManage,
  onDownload,
}: SubscriptionsTableProps) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const first = rows.length ? (page - 1) * pageSize + 1 : 0;
  const last = rows.length ? first + rows.length - 1 : 0;

  return (
    <section className="overflow-hidden rounded-3xl border border-[#EEF1EE] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF1EE] px-5 py-4">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search subscriber, order, user..."
          className="w-full max-w-xs"
        />
        <Button variant="forest" size="sm" onClick={onDownload}>
          <Sheet className="mr-1.5 h-3.5 w-3.5" />
          Download
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
              {headers.map((header) => (
                <th key={header} className="px-5 py-3">
                  {header}
                </th>
              ))}
              <th className="px-5 py-3 text-right">Manage</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[#EEF1EE]">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <InitialsAvatar
                      initials={row.initials}
                      tone={subscriptionAvatarTone[row.status]}
                    />
                    <div>
                      <p className="font-semibold text-[#202420]">{row.name}</p>
                      <p className="text-xs text-[#657069]">{row.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className="text-lg font-bold text-[#2E5A12]">{row.purchases[0].credits}</span>
                  <span className="ml-1 text-xs text-[#657069]">
                    {row.purchases[0].credits === 1 ? "credit" : "credits"}
                  </span>
                </td>
                <td className="px-5 py-3 font-semibold text-[#202420]">
                  {formatEuro(row.purchases[0].amount)}
                </td>
                <td className="px-5 py-3 text-[#3A433C]">{row.paymentMethod}</td>
                <td className="px-5 py-3">
                  <ToneBadge
                    tone={subscriptionStatusTone[row.status]}
                    icon={<span className="h-1.5 w-1.5 rounded-full bg-current" />}
                  >
                    {subscriptionStatusLabel[row.status]}
                  </ToneBadge>
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onManage(row)}
                    className="rounded-full bg-[#EEF3EA] px-4 py-1.5 text-xs font-bold text-[#2E5A12] hover:bg-[#E0EAD8]"
                  >
                    Manage
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#657069]">
                  {isLoading
                    ? "Loading purchases..."
                    : search.trim()
                      ? "No subscribers match your search."
                      : "No purchases yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PaginationBar
        page={page}
        totalPages={totalPages}
        summary={`Showing ${first}–${last} of ${total} results · Page ${page} of ${totalPages}`}
        onPageChange={onPageChange}
      />
    </section>
  );
};

export default SubscriptionsTable;
