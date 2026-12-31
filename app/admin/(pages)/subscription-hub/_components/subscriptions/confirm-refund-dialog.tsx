"use client";

import { AlertCircle, CircleCheck, RefreshCcw, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import Dialog from "@/components/UI/dialogs/dialog";
import { formatEuro } from "@/utils/currency.util";
import type { Subscriber } from "@/types/subscription-hub/subscription.type";

import { formatCredits } from "../../_utils/subscription-status.util";

interface ConfirmRefundDialogProps {
  subscriber: Subscriber | null;
  open: boolean;
  isBusy: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ConfirmRefundDialog = ({
  subscriber,
  open,
  isBusy,
  onClose,
  onConfirm,
}: ConfirmRefundDialogProps) => {
  if (!subscriber) return null;

  const [latest] = subscriber.purchases;

  return (
    <Dialog open={open} onClose={onClose} size="md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE2E0] text-[#B42318]">
            <RefreshCcw className="h-5 w-5" />
          </span>
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#202420]">
              Confirm Refund
              <ToneBadge tone="gray">{subscriber.id}</ToneBadge>
            </h2>
            <p className="text-xs text-[#657069]">
              Review the refund details below before finalizing.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="rounded-full border border-[#DDE3DD] p-1.5 text-[#3A433C] hover:bg-[#F4F7F4]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <dl className="mt-5 space-y-3 rounded-2xl bg-[#F5F7F4] p-4 text-xs">
        <div className="flex items-start justify-between gap-3 border-b border-[#E4E9E4] pb-3">
          <dt className="text-[#657069]">Customer Name</dt>
          <dd className="text-right">
            <p className="text-sm font-bold text-[#202420]">{subscriber.name}</p>
            <p className="text-[#657069]">{subscriber.email}</p>
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-[#657069]">Amount to Refund</dt>
          <dd className="text-xl font-bold text-[#B42318]">
            {formatEuro(latest.amount)}
          </dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-[#657069]">Original Payment Method</dt>
          <dd className="font-bold text-[#202420]">{subscriber.paymentMethod}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-[#657069]">Credits & Invoice</dt>
          <dd className="text-[#202420]">
            {formatCredits(latest.credits)} · {latest.invoice}
          </dd>
        </div>
      </dl>

      <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#FDECEA] px-3 py-2 text-xs text-[#B42318]">
        <AlertCircle className="h-3.5 w-3.5" />
        This action is final and marks the subscription as Refunded.
      </p>

      <div className="mt-5 flex justify-end gap-2 border-t border-[#EEF1EE] pt-4">
        <button
          type="button"
          onClick={onClose}
          className="h-9 rounded-full border border-[#DDE3DD] px-5 text-xs font-bold text-[#202420] hover:bg-[#F4F7F4]"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={isBusy}
          onClick={onConfirm}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#B42318] px-5 text-xs font-bold text-white hover:bg-[#9A1D14] disabled:opacity-60"
        >
          <CircleCheck className="h-3.5 w-3.5" />
          {isBusy ? "Processing..." : "Confirm Refund"}
        </button>
      </div>
    </Dialog>
  );
};

export default ConfirmRefundDialog;
