"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  exportAdminStoreOrdersCsv,
  getAdminStoreOrderInvoice,
  refundAdminStoreOrder,
} from "@/service/package-store/package-store.service";
import { getExamPurchases } from "@/service/subscription-hub/exam-credits.service";
import type {
  CreditPurchase,
  ExamProgram,
  Subscriber,
  SubscriptionStatItem,
} from "@/types/subscription-hub/subscription.type";
import {
  downloadBlobFile,
  downloadTextFile,
} from "@/utils/package-store-download.util";

import { getErrorMessage } from "../_utils/error-message.util";
import { toStatItems, toSubscriber } from "../_utils/exam-purchases.util";

const PAGE_SIZE = 20;
const SEARCH_DELAY_MS = 400;

export const useSubscriptions = (program: ExamProgram) => {
  const [search, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [stats, setStats] = useState<SubscriptionStatItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefunding, setIsRefunding] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isRefundOpen, setIsRefundOpen] = useState(false);

  const load = useCallback(
    async (isCurrent: () => boolean = () => true) => {
      try {
        const response = await getExamPurchases(program, {
          search,
          page,
          limit: PAGE_SIZE,
        });
        if (!isCurrent()) return;
        setSubscribers(response.items.map((item) => toSubscriber(program, item)));
        setStats(toStatItems(response.stats));
        setTotal(response.meta.total);
      } catch (error) {
        if (isCurrent()) toast.error(getErrorMessage(error));
      } finally {
        if (isCurrent()) setIsLoading(false);
      }
    },
    [page, program, search],
  );

  useEffect(() => {
    let isCurrent = true;
    const timeoutId = window.setTimeout(
      () => void load(() => isCurrent),
      search ? SEARCH_DELAY_MS : 0,
    );

    return () => {
      isCurrent = false;
      window.clearTimeout(timeoutId);
    };
  }, [load, search]);

  const selected: Subscriber | null =
    subscribers.find((item) => item.id === selectedId) ?? null;

  const setSearch = (value: string) => {
    setSearchText(value);
    setPage(1);
  };

  const confirmRefund = async () => {
    const orderId = selected?.purchases[0].orderId;
    if (!orderId || isRefunding) return;

    setIsRefunding(true);
    try {
      await refundAdminStoreOrder(orderId, {
        reason: `${program.toUpperCase()} credit refund from the Subscription Hub`,
      });
      setIsRefundOpen(false);
      toast.success("Refund processed");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsRefunding(false);
    }
    await load();
  };

  const downloadInvoice = async (purchase: CreditPurchase) => {
    if (!purchase.orderId) {
      toast.success(`${purchase.invoice} downloaded`);
      return;
    }

    try {
      const file = await getAdminStoreOrderInvoice(purchase.orderId);
      downloadBlobFile(file.blob, file.fileName);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const downloadReport = async () => {
    try {
      downloadTextFile(
        await exportAdminStoreOrdersCsv({
          packageType: `${program}_credit`,
        }),
        `${program}-credit-purchases.csv`,
        "text/csv;charset=utf-8",
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return {
    stats,
    rows: subscribers,
    isLoading,
    search,
    setSearch,
    page,
    setPage,
    pageSize: PAGE_SIZE,
    total,
    selected,
    openManage: (subscriber: Subscriber) => setSelectedId(subscriber.id),
    closeManage: () => setSelectedId(null),
    isRefundOpen,
    isRefunding,
    openRefund: () => setIsRefundOpen(true),
    closeRefund: () => setIsRefundOpen(false),
    confirmRefund,
    downloadInvoice,
    downloadReport,
  };
};
