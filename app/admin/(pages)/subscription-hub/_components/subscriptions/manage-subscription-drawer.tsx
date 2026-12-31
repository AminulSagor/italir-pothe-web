"use client";

import { Download, RefreshCcw } from "lucide-react";

import InitialsAvatar from "@/components/UI/avatars/initials-avatar";
import ToneBadge from "@/components/UI/badges/tone-badge";
import Button from "@/components/UI/buttons/button";
import SideDrawer from "@/components/UI/drawers/side-drawer";
import { formatEuro } from "@/utils/currency.util";
import type {
  CreditPurchase,
  Subscriber,
  SubscriptionStatus,
} from "@/types/subscription-hub/subscription.type";

import {
  formatCredits,
  subscriptionStatusLabel,
} from "../../_utils/subscription-status.util";

interface ManageSubscriptionDrawerProps {
  subscriber: Subscriber | null;
  onClose: () => void;
  onRefund: () => void;
  onDownloadInvoice: (purchase: CreditPurchase) => void;
}

const statuses: SubscriptionStatus[] = ["active", "refunded", "refund_requested"];

const SectionLabel = ({ children }: { children: string }) => (
  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
    {children}
  </p>
);

const ManageSubscriptionDrawer = ({
  subscriber,
  onClose,
  onRefund,
  onDownloadInvoice,
}: ManageSubscriptionDrawerProps) => {
  if (!subscriber) return null;

  const [latest] = subscriber.purchases;
  const isRefunded = subscriber.status === "refunded";

  return (
    <SideDrawer
      open
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          Manage Subscription
          <ToneBadge tone="gray">{subscriber.id}</ToneBadge>
        </span>
      }
      subtitle="Review subscriber profile, purchased credits, and refund actions."
      footer={
        <>
          <button
            type="button"
            disabled={isRefunded || Boolean(subscriber.refundBlockedReason)}
            onClick={onRefund}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F5C2BD] bg-[#FDECEA] px-4 text-xs font-bold text-[#B42318] disabled:opacity-50"
          >
            <RefreshCcw className="h-3.5 w-3.5" />
            {isRefunded ? "Refunded" : "Process Refund"}
          </button>
          <Button variant="forest" size="sm" onClick={onClose}>
            Done
          </Button>
        </>
      }
    >
      <div>
        <SectionLabel>Subscriber Details</SectionLabel>
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F5F7F4] p-3">
          <div className="flex items-center gap-3">
            <InitialsAvatar initials={subscriber.initials} />
            <div>
              <p className="text-sm font-semibold text-[#202420]">{subscriber.name}</p>
              <p className="text-xs text-[#657069]">{subscriber.email}</p>
            </div>
          </div>
          <ToneBadge tone="gray">{subscriber.level}</ToneBadge>
        </div>
      </div>

      <div>
        <SectionLabel>Purchased Credits</SectionLabel>
        <div className="rounded-2xl bg-[#F5F7F4] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-bold text-[#202420]">{formatCredits(latest.credits)}</p>
              <p className="text-xs text-[#3F7A12]">One-time payment</p>
            </div>
            <p className="font-bold text-[#202420]">{formatEuro(latest.amount)}</p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E4E9E4] pt-3 text-xs">
            {[
              ["Purchase Date", latest.date],
              ["Payment Method", subscriber.paymentMethod],
              ["Price per Credit", formatEuro(latest.amount / latest.credits)],
              ["Invoice", latest.invoice],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[#657069]">{label}</dt>
                <dd className="font-bold text-[#202420]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div>
        <SectionLabel>Subscription Status</SectionLabel>
        <ul className="grid grid-cols-3 gap-2">
          {statuses.map((status) => {
            const isCurrent = subscriber.status === status;

            return (
              <li
                key={status}
                aria-current={isCurrent ? "true" : undefined}
                className={`flex min-h-10 items-center justify-center rounded-full border px-2 text-center text-xs font-semibold ${
                  isCurrent
                    ? "border-[#2E5A12] bg-[#C8F5A0] text-[#2E5A12]"
                    : "border-[#DDE3DD] bg-white text-[#657069]"
                }`}
              >
                {subscriptionStatusLabel[status]}
              </li>
            );
          })}
        </ul>
        {subscriber.refundRequestReason && (
          <p className="mt-2 text-xs text-[#3A433C]">
            Student&apos;s reason: {subscriber.refundRequestReason}
          </p>
        )}
        {subscriber.refundBlockedReason && (
          <p className="mt-2 text-xs text-[#B42318]">
            {subscriber.refundBlockedReason}
          </p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between">
          <SectionLabel>Purchase History</SectionLabel>
          <span className="mb-2 text-[11px] text-[#657069]">
            {subscriber.purchases.length}{" "}
            {subscriber.purchases.length === 1 ? "purchase" : "purchases"}
          </span>
        </div>
        <div className="divide-y divide-[#EEF1EE] rounded-2xl bg-[#F5F7F4]">
          {subscriber.purchases.map((item, index) => (
            <div key={item.invoice} className="flex items-center justify-between gap-3 px-3 py-2.5">
              <div>
                <p className="text-xs font-bold text-[#202420]">{item.date}</p>
                <p className="text-[11px] text-[#657069]">
                  {formatCredits(item.credits)} · {item.invoice}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#202420]">
                  {formatEuro(item.amount)}
                </span>
                {(item.status ?? (index === 0 ? subscriber.status : "active")) ===
                "refunded" ? (
                  <ToneBadge tone="orange">Refunded</ToneBadge>
                ) : (
                  <ToneBadge tone="lime">Paid</ToneBadge>
                )}
                <button
                  type="button"
                  aria-label={`Download ${item.invoice}`}
                  onClick={() => onDownloadInvoice(item)}
                  className="rounded-full border border-[#DDE3DD] bg-white p-1.5 text-[#3A433C] hover:bg-[#F4F7F4]"
                >
                  <Download className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SideDrawer>
  );
};

export default ManageSubscriptionDrawer;
