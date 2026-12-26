import type { ExamProgram } from "./subscription.type";

export interface DiscountTier {
  id: string;
  minCredits: number;
  discount: number;
  enabled: boolean;
}

export interface CreditPricingConfig {
  program: ExamProgram;
  active: boolean;
  basePrice: number;
  maxDiscountCap: number;
  minCreditsPerPack: number;
  maxOrderCap: number;
  tiers: DiscountTier[];
}

export interface CreditPricingCopy {
  title: string;
  description: string;
  breadcrumb: string;
  syncedLabel: string;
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
