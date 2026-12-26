"use client";

import { Download } from "lucide-react";

import InitialsAvatar from "@/components/UI/avatars/initials-avatar";
import ToneBadge from "@/components/UI/badges/tone-badge";
import Button from "@/components/UI/buttons/button";
import SearchInput from "@/components/UI/inputs/search-input";
import PaginationBar from "@/components/UI/tables/pagination-bar";
import { formatEuro } from "@/utils/currency.util";
import type { Subscriber } from "@/types/subscription-hub/subscription.type";

import {
  subscriptionAvatarTone,
  subscriptionStatusTone,
} from "../../_utils/subscription-status.util";

interface SubscriptionsTableProps {
  rows: Subscriber[];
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
  "Next Renewal",
];

const SubscriptionsTable = ({
  rows,
  search,
  onSearchChange,
  onManage,
  onDownload,
}: SubscriptionsTableProps) => {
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
          <Download className="mr-1.5 h-3.5 w-3.5" />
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
                  <span className="text-lg font-bold text-[#2E5A12]">{row.credits}</span>
                  <span className="ml-1 text-xs text-[#657069]">credits</span>
                </td>
                <td className="px-5 py-3 font-semibold text-[#202420]">
                  {formatEuro(row.amount)}
                </td>
                <td className="px-5 py-3 text-[#3A433C]">{row.paymentMethod}</td>
                <td className="px-5 py-3">
                  <ToneBadge
                    tone={subscriptionStatusTone[row.status]}
                    icon={<span className="h-1.5 w-1.5 rounded-full bg-current" />}
                  >
                    {row.status}
                  </ToneBadge>
                </td>
                <td
                  className={`px-5 py-3 text-xs ${
                    row.status === "due" ? "text-[#B42318]" : "text-[#3A433C]"
                  }`}
                >
                  {row.nextRenewal ?? "—"}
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
                <td colSpan={7} className="px-5 py-10 text-center text-sm text-[#657069]">
                  No subscribers match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <PaginationBar
        page={1}
        totalPages={1}
        summary={`Showing 1-${rows.length} of ${rows.length} results · Page 1 of 1`}
        onPageChange={() => undefined}
      />
    </section>
  );
};

export default SubscriptionsTable;
