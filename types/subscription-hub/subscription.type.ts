export type ExamProgram = "cefr" | "cils";

export type SubscriptionStatus = "active" | "refunded" | "refund_requested";

export type PaymentMethod =
  | "Card"
  | "Apple Pay"
  | "Google Pay"
  | "Bank Transfer"
  | "Google Play"
  | "App Store";

export interface SubscriptionStatItem {
  id: string;
  label: string;
  value: string;
}

/** One-time purchase of test credits. */
export interface CreditPurchase {
  invoice: string;
  date: string;
  credits: number;
  amount: number;
  /** Real purchases only. */
  orderId?: string;
  status?: SubscriptionStatus;
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  initials: string;
  level: string;
  paymentMethod: PaymentMethod;
  /** Status of the first purchase in the list. */
  status: SubscriptionStatus;
  /** The purchase of this row, then the other ones, newest first. */
  purchases: [CreditPurchase, ...CreditPurchase[]];
  refundBlockedReason?: string;
  /** Written by the student. */
  refundRequestReason?: string;
}
