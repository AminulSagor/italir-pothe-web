import type { ExamProgram } from "./subscription.type";

/** Products created in the stores. Used by CEFR only. */
export interface StoreProductIds {
  googleProductId?: string | null;
  appleProductId?: string | null;
}

export interface DiscountTier extends StoreProductIds {
  id: string;
  minCredits: number;
  discount: number;
  enabled: boolean;
}

export interface FreeTrialConfig {
  active: boolean;
  creditLimit: number;
}

/** The product IDs here belong to the single credit. */
export interface CreditPricingConfig extends StoreProductIds {
  program: ExamProgram;
  active: boolean;
  basePrice: number;
  maxDiscountCap: number;
  minCreditsPerPack: number;
  maxOrderCap: number;
  freeTrial: FreeTrialConfig;
  tiers: DiscountTier[];
}

export interface CreditPricingCopy {
  title: string;
  description: string;
  breadcrumb: string;
  creditUnit: string;
  baseCardTitle: string;
  baseCardDescription: string;
  basePriceLabel: string;
  thresholdLabel: string;
  thresholdHint: string;
  minCreditsLabel: string;
  maxOrderLabel: string;
  tiersTitle: string;
  tiersDescription: string;
  savingsTitle: string;
  tierChipSuffix: string;
}
