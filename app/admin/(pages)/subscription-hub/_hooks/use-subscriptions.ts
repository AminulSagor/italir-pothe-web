"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import {
  subscribersMock,
  subscriptionStatsMock,
} from "@/mock/subscription-hub/subscriptions.mock";
import type {
  ExamProgram,
  Subscriber,
  SubscriptionStatus,
} from "@/types/subscription-hub/subscription.type";

export const useSubscriptions = () => {
  const [program, setProgram] = useState<ExamProgram>("cefr");
  const [search, setSearch] = useState("");
  const [subscribers, setSubscribers] = useState(subscribersMock);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isRefundOpen, setIsRefundOpen] = useState(false);

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = subscribers[program];

    if (!query) return list;

    return list.filter((item) =>
      [item.name, item.email, item.id].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [program, search, subscribers]);

  const selected: Subscriber | null =
    subscribers[program].find((item) => item.id === selectedId) ?? null;

  const updateSelected = (patch: Partial<Subscriber>) => {
    if (!selectedId) return;

    setSubscribers((current) => ({
      ...current,
      [program]: current[program].map((item) =>
        item.id === selectedId ? { ...item, ...patch } : item,
      ),
    }));
  };

  const changeStatus = (status: SubscriptionStatus) => {
    updateSelected({ status });
    toast.success(`Subscription marked as ${status}`);
  };

  const confirmRefund = () => {
    updateSelected({ status: "refunded", nextRenewal: null });
    setIsRefundOpen(false);
    toast.success("Refund processed");
  };

  const changeProgram = (value: ExamProgram) => {
    setProgram(value);
    setSelectedId(null);
  };

  return {
    program,
    changeProgram,
    stats: subscriptionStatsMock[program],
    rows,
    search,
    setSearch,
    selected,
    openManage: (subscriber: Subscriber) => setSelectedId(subscriber.id),
    closeManage: () => setSelectedId(null),
    changeStatus,
    isRefundOpen,
    openRefund: () => setIsRefundOpen(true),
    closeRefund: () => setIsRefundOpen(false),
    confirmRefund,
  };
};
