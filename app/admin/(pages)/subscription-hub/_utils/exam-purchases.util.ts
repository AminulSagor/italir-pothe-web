import type {
  ExamPurchase,
  ExamPurchaseRow,
  ExamPurchasesResponse,
} from "@/types/subscription-hub/exam-purchase.type";
import type {
  CreditPurchase,
  ExamProgram,
  Subscriber,
  SubscriptionStatItem,
} from "@/types/subscription-hub/subscription.type";
import { formatEuro } from "@/utils/currency.util";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
});

const toPurchase = (item: ExamPurchase): CreditPurchase => ({
  invoice: item.orderNumber,
  orderId: item.orderId,
  date: dateFormatter.format(new Date(item.purchasedAt)),
  credits: item.credits,
  amount: Number(item.amountEur),
  status: item.status,
});

const getInitials = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

const getRefundBlockedReason = (item: ExamPurchaseRow): string | undefined => {
  if (item.status === "refunded" || item.canRefund) return undefined;

  return item.usedCredits > 0
    ? `${item.usedCredits} of ${item.credits} credits already used, so this purchase cannot be refunded.`
    : "Only Apple can refund App Store purchases.";
};

/** One table row per purchase, so every purchase can be refunded. */
export const toSubscriber = (
  program: ExamProgram,
  item: ExamPurchaseRow,
): Subscriber => {
  const name = item.student.name ?? "Unknown student";

  return {
    id: item.orderNumber,
    name,
    email: item.student.email ?? "—",
    initials: getInitials(name),
    level: item.student.level
      ? `${program.toUpperCase()} ${item.student.level}`
      : "Not tested",
    paymentMethod:
      item.provider === "google_play" ? "Google Play" : "App Store",
    status: item.status,
    purchases: [toPurchase(item), ...item.otherPurchases.map(toPurchase)],
    refundBlockedReason: getRefundBlockedReason(item),
    refundRequestReason: item.refundRequestReason ?? undefined,
  };
};

export const toStatItems = (
  stats: ExamPurchasesResponse["stats"],
): SubscriptionStatItem[] => [
  { id: "students", label: "Enrolled Students", value: String(stats.students) },
  { id: "active", label: "Active Purchases", value: String(stats.activePurchases) },
  {
    id: "purchases",
    label: "Package Purchases (30d)",
    value: formatEuro(stats.revenueLast30DaysEur),
  },
  {
    id: "conversion",
    label: "Free Trial Conversion Rate",
    value: `${stats.conversionPercentage}%`,
  },
];
