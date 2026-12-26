export type ExamProgram = "cefr" | "cils";

export type SubscriptionStatus = "active" | "due" | "canceled" | "refunded";

export type PaymentMethod = "Card" | "Apple Pay" | "Google Pay" | "Bank Transfer";

export type BillingCycle = "Monthly" | "Quarterly" | "Yearly";

export interface SubscriptionStatItem {
  id: string;
  label: string;
  value: string;
  caption?: string;
}

export interface BillingHistoryItem {
  id: string;
  date: string;
  plan: string;
  invoice: string;
  amount: number;
}

export interface SubscriptionPlan {
  name: string;
  price: number;
  priceUnit: string;
  note: string;
  purchaseDate: string;
  billingCycle: BillingCycle;
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  initials: string;
  level: string;
  credits: number;
  amount: number;
  paymentMethod: PaymentMethod;
  status: SubscriptionStatus;
  nextRenewal: string | null;
  plan: SubscriptionPlan;
  billingHistory: BillingHistoryItem[];
}
