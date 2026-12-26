"use client";

import toast from "react-hot-toast";

import ToneBadge from "@/components/UI/badges/tone-badge";
import PageHeader from "@/components/UI/headers/page-header";

import { useSubscriptions } from "./_hooks/use-subscriptions";
import ConfirmRefundDialog from "./_components/subscriptions/confirm-refund-dialog";
import ManageSubscriptionDrawer from "./_components/subscriptions/manage-subscription-drawer";
import ProgramToggle from "./_components/subscriptions/program-toggle";
import SubscriptionStats from "./_components/subscriptions/subscription-stats";
import SubscriptionsTable from "./_components/subscriptions/subscriptions-table";

export default function SubscriptionHubPage() {
  const {
    program,
    changeProgram,
    stats,
    rows,
    search,
    setSearch,
    selected,
    openManage,
    closeManage,
    changeStatus,
    isRefundOpen,
    openRefund,
    closeRefund,
    confirmRefund,
  } = useSubscriptions();

  const programLabel = program === "cefr" ? "CEFR Testing System" : "CILS Exam System";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-[#657069]">
          {programLabel} <span className="mx-1">›</span>
          <span className="font-semibold text-[#2E5A12]">
            Subscriptions & Purchase History
          </span>
        </p>
        <ToneBadge tone="lime" icon={<span className="h-1.5 w-1.5 rounded-full bg-[#2E5A12]" />}>
          System Online
        </ToneBadge>
      </div>

      <PageHeader
        title="Subscriptions & Purchases"
        description="Oversee active subscriptions, purchase history, and user account status."
        actions={<ProgramToggle value={program} onChange={changeProgram} />}
      />

      <SubscriptionStats stats={stats} />

      <SubscriptionsTable
        rows={rows}
        search={search}
        onSearchChange={setSearch}
        onManage={openManage}
        onDownload={() => toast.success("Subscription report downloaded")}
      />

      <ManageSubscriptionDrawer
        subscriber={isRefundOpen ? null : selected}
        onClose={closeManage}
        onStatusChange={changeStatus}
        onRefund={openRefund}
        onDownloadInvoice={(invoice) => toast.success(`${invoice} downloaded`)}
      />

      <ConfirmRefundDialog
        subscriber={selected}
        open={isRefundOpen}
        onClose={closeRefund}
        onConfirm={confirmRefund}
      />
    </div>
  );
}
