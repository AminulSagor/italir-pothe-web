"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import {
  subscribersMock,
  subscriptionStatsMock,
} from "@/mock/subscription-hub/subscriptions.mock";
import {
  exportAdminStoreOrdersCsv,
  getAdminStoreOrderInvoice,
  refundAdminStoreOrder,
} from "@/service/package-store/package-store.service";
import { getCefrPurchases } from "@/service/subscription-hub/cefr-credits.service";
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

import { toStatItems, toSubscriber } from "../_utils/cefr-purchases.util";
import { getErrorMessage } from "../_utils/error-message.util";

const PAGE_SIZE = 20;
const SEARCH_DELAY_MS = 400;

/** CEFR uses the backend. CILS is still a design with sample data. */
export const useSubscriptions = (program: ExamProgram) => {
  const isLive = program === "cefr";
  const [search, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [subscribers, setSubscribers] = useState<Subscriber[]>(
    isLive ? [] : subscribersMock[program],
  );
  const [stats, setStats] = useState<SubscriptionStatItem[]>(
    isLive ? [] : subscriptionStatsMock[program],
  );
  const [total, setTotal] = useState(subscribers.length);
  const [isLoading, setIsLoading] = useState(isLive);
  const [isRefunding, setIsRefunding] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isRefundOpen, setIsRefundOpen] = useState(false);

  const load = useCallback(
    async (isCurrent: () => boolean = () => true) => {
      try {
        const response = await getCefrPurchases({
          search,
          page,
          limit: PAGE_SIZE,
        });
        if (!isCurrent()) return;
        setSubscribers(response.items.map(toSubscriber));
        setStats(toStatItems(response.stats));
        setTotal(response.meta.total);
      } catch (error) {
        if (isCurrent()) toast.error(getErrorMessage(error));
      } finally {
        if (isCurrent()) setIsLoading(false);
      }
    },
    [page, search],
  );

  useEffect(() => {
    if (!isLive) return;

    let isCurrent = true;
    const timeoutId = window.setTimeout(
      () => void load(() => isCurrent),
      search ? SEARCH_DELAY_MS : 0,
    );

    return () => {
      isCurrent = false;
      window.clearTimeout(timeoutId);
    };
  }, [isLive, load, search]);

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (isLive || !query) return subscribers;

    return subscribers.filter((item) =>
      [
        item.name,
        item.email,
        item.id,
        ...item.purchases.map((purchase) => purchase.invoice),
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [isLive, search, subscribers]);

  const selected: Subscriber | null =
    subscribers.find((item) => item.id === selectedId) ?? null;

  const setSearch = (value: string) => {
    setSearchText(value);
    setPage(1);
  };

  const confirmRefund = async () => {
    if (!isLive) {
      setSubscribers((current) =>
        current.map((item) =>
          item.id === selectedId ? { ...item, status: "refunded" } : item,
        ),
      );
      setIsRefundOpen(false);
      toast.success("Refund processed");
      return;
    }

    const orderId = selected?.purchases[0].orderId;
    if (!orderId || isRefunding) return;

    setIsRefunding(true);
    try {
      await refundAdminStoreOrder(orderId, {
        reason: "CEFR credit refund from the Subscription Hub",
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
    if (!isLive) {
      toast.success("Subscription report downloaded");
      return;
    }

    try {
      downloadTextFile(
        await exportAdminStoreOrdersCsv({ packageType: "cefr_credit" }),
        "cefr-credit-purchases.csv",
        "text/csv;charset=utf-8",
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return {
    stats,
    rows,
    isLoading,
    search,
    setSearch,
    page,
    setPage,
    pageSize: PAGE_SIZE,
    total: isLive ? total : rows.length,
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
