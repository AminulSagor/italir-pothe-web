"use client";

import { Download, RotateCcw } from "lucide-react";

import InitialsAvatar from "@/components/UI/avatars/initials-avatar";
import ToneBadge from "@/components/UI/badges/tone-badge";
import Button from "@/components/UI/buttons/button";
import SideDrawer from "@/components/UI/drawers/side-drawer";
import { formatEuro } from "@/utils/currency.util";
import type {
  Subscriber,
  SubscriptionStatus,
} from "@/types/subscription-hub/subscription.type";

interface ManageSubscriptionDrawerProps {
  subscriber: Subscriber | null;
  onClose: () => void;
  onStatusChange: (status: SubscriptionStatus) => void;
  onRefund: () => void;
  onDownloadInvoice: (invoice: string) => void;
}

const editableStatuses: SubscriptionStatus[] = ["active", "due", "canceled"];

const SectionLabel = ({ children }: { children: string }) => (
  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
    {children}
  </p>
);

const ManageSubscriptionDrawer = ({
  subscriber,
  onClose,
  onStatusChange,
  onRefund,
  onDownloadInvoice,
}: ManageSubscriptionDrawerProps) => {
  if (!subscriber) return null;

  const { plan } = subscriber;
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
      subtitle="Review subscriber profile, plan billing, and cycle actions."
      footer={
        <>
          <button
            type="button"
            disabled={isRefunded}
            onClick={onRefund}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F5C2BD] bg-[#FDECEA] px-4 text-xs font-bold text-[#B42318] disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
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
        <SectionLabel>Current Plan Specifics</SectionLabel>
        <div className="rounded-2xl bg-[#F5F7F4] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-bold text-[#202420]">{plan.name}</p>
              <p className="text-xs text-[#3F7A12]">{plan.note}</p>
            </div>
            <p className="font-bold text-[#202420]">
              {formatEuro(plan.price)} / {plan.priceUnit}
            </p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
            {[
              ["Purchase Date", plan.purchaseDate],
              ["Next Renewal", subscriber.nextRenewal ?? "—"],
              ["Payment Method", subscriber.paymentMethod],
              ["Billing Cycle", plan.billingCycle],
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
        <div className="grid grid-cols-3 gap-2">
          {editableStatuses.map((status) => {
            const isActive = subscriber.status === status;

            return (
              <button
                key={status}
                type="button"
                disabled={isRefunded}
                onClick={() => onStatusChange(status)}
                className={`h-10 rounded-full border text-sm font-semibold capitalize transition disabled:opacity-50 ${
                  isActive
                    ? "border-[#2E5A12] bg-[#C8F5A0] text-[#2E5A12]"
                    : "border-[#DDE3DD] bg-white text-[#3A433C] hover:bg-[#F4F7F4]"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <SectionLabel>Billing History</SectionLabel>
          <span className="mb-2 text-[11px] text-[#657069]">
            Last {subscriber.billingHistory.length} cycles
          </span>
        </div>
        <div className="divide-y divide-[#EEF1EE] rounded-2xl bg-[#F5F7F4]">
          {subscriber.billingHistory.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
              <div>
                <p className="text-xs font-bold text-[#202420]">{item.date}</p>
                <p className="text-[11px] text-[#657069]">
                  {item.plan} · {item.invoice}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#202420]">
                  {formatEuro(item.amount)}
                </span>
                <ToneBadge tone="lime">Paid</ToneBadge>
                <button
                  type="button"
                  aria-label={`Download ${item.invoice}`}
                  onClick={() => onDownloadInvoice(item.invoice)}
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
