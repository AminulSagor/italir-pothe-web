import type { SubscriptionStatus } from "./subscription.type";

export interface ExamPurchase {
  orderId: string;
  orderNumber: string;
  purchasedAt: string;
  credits: number;
  usedCredits: number;
  remainingCredits: number;
  amountEur: string;
  provider: "google_play" | "app_store";
  status: SubscriptionStatus;
  refundRequestReason: string | null;
  canRefund: boolean;
}

export interface ExamPurchaseRow extends ExamPurchase {
  student: {
    id: string;
    name: string | null;
    email: string | null;
    level: string | null;
  };
  otherPurchases: ExamPurchase[];
}

export interface ExamPurchasesResponse {
  items: ExamPurchaseRow[];
  stats: {
    students: number;
    activePurchases: number;
    revenueLast30DaysEur: number;
    conversionPercentage: number;
  };
  meta: { page: number; limit: number; total: number; totalPages: number };
}
