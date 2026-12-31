"use client";

import ToneBadge from "@/components/UI/badges/tone-badge";
import PageHeader from "@/components/UI/headers/page-header";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

import { useSubscriptions } from "../../_hooks/use-subscriptions";
import ConfirmRefundDialog from "./confirm-refund-dialog";
import ManageSubscriptionDrawer from "./manage-subscription-drawer";
import ProgramToggle from "./program-toggle";
import SubscriptionStats from "./subscription-stats";
import SubscriptionsTable from "./subscriptions-table";

interface SubscriptionsViewProps {
  program: ExamProgram;
}

const programLabels: Record<ExamProgram, string> = {
  cefr: "CEFR Testing System",
  cils: "CILS Exam System",
};

const SubscriptionsView = ({ program }: SubscriptionsViewProps) => {
  const {
    stats,
    rows,
    isLoading,
    page,
    setPage,
    pageSize,
    total,
    search,
    setSearch,
    selected,
    openManage,
    closeManage,
    isRefundOpen,
    isRefunding,
    openRefund,
    closeRefund,
    confirmRefund,
    downloadInvoice,
    downloadReport,
  } = useSubscriptions(program);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-[#657069]">
          {programLabels[program]} <span className="mx-1">›</span>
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
        actions={<ProgramToggle value={program} />}
      />

      <SubscriptionStats stats={stats} />

      <SubscriptionsTable
        rows={rows}
        isLoading={isLoading}
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        search={search}
        onSearchChange={setSearch}
        onManage={openManage}
        onDownload={downloadReport}
      />

      <ManageSubscriptionDrawer
        subscriber={isRefundOpen ? null : selected}
        onClose={closeManage}
        onRefund={openRefund}
        onDownloadInvoice={downloadInvoice}
      />

      <ConfirmRefundDialog
        subscriber={selected}
        open={isRefundOpen}
        isBusy={isRefunding}
        onClose={closeRefund}
        onConfirm={confirmRefund}
      />
    </div>
  );
};

export default SubscriptionsView;
