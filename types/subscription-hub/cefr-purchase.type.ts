import type { SubscriptionStatus } from "./subscription.type";

export interface CefrPurchase {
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

export interface CefrPurchaseRow extends CefrPurchase {
  student: {
    id: string;
    name: string | null;
    email: string | null;
    level: string | null;
  };
  otherPurchases: CefrPurchase[];
}

export interface CefrPurchasesResponse {
  items: CefrPurchaseRow[];
  stats: {
    students: number;
    activePurchases: number;
    revenueLast30DaysEur: number;
    conversionPercentage: number;
  };
  meta: { page: number; limit: number; total: number; totalPages: number };
}
