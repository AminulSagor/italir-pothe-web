import type {
  CreditPricingConfig,
  CreditPricingCopy,
} from "@/types/subscription-hub/credit-pricing.type";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

export const creditPricingMock: Record<ExamProgram, CreditPricingConfig> = {
  cefr: {
    program: "cefr",
    active: true,
    basePrice: 4.5,
    maxDiscountCap: 75,
    minCreditsPerPack: 1,
    maxOrderCap: 500,
    freeTrial: { active: true, creditLimit: 10 },
    tiers: [
      { id: "cefr-t1", minCredits: 5, discount: 10, enabled: true },
      { id: "cefr-t2", minCredits: 15, discount: 18, enabled: true },
      { id: "cefr-t3", minCredits: 30, discount: 25, enabled: true },
      { id: "cefr-t4", minCredits: 50, discount: 33, enabled: true },
    ],
  },
  cils: {
    program: "cils",
    active: true,
    basePrice: 12,
    maxDiscountCap: 60,
    minCreditsPerPack: 1,
    maxOrderCap: 200,
    freeTrial: { active: true, creditLimit: 10 },
    tiers: [
      { id: "cils-t1", minCredits: 3, discount: 10, enabled: true },
      { id: "cils-t2", minCredits: 6, discount: 18, enabled: true },
      { id: "cils-t3", minCredits: 12, discount: 28, enabled: true },
      { id: "cils-t4", minCredits: 20, discount: 35, enabled: true },
    ],
  },
};

export const creditPricingCopyMock: Record<ExamProgram, CreditPricingCopy> = {
  cefr: {
    title: "CEFR Test Credit Pricing",
    description:
      "Define base credit pricing, bulk discount tiers, and package threshold limits for CEFR Level Test packs.",
    breadcrumb: "CEFR Credit Pricing",
    creditUnit: "credit",
    baseCardTitle: "Base Credit Price & Thresholds",
    baseCardDescription:
      "Set the standard per-credit rate and quantity boundaries for custom packs.",
    basePriceLabel: "Base Price per Test Credit",
    thresholdLabel: "Package Threshold Limits",
    thresholdHint: "Controls minimum & maximum order quantities",
    minCreditsLabel: "Min Credits / Pack",
    maxOrderLabel: "Max Order Cap",
    tiersTitle: "Bulk Discount Tiers",
    tiersDescription:
      "Automatic volume discounts applied when students reach each credit threshold.",
    savingsTitle: "Tier Savings Breakdown",
    tierChipSuffix: "Credits",
  },
  cils: {
    title: "CILS Exam Credit Pricing",
    description:
      "Configure per-test credit pricing, bulk discount thresholds, and package limits exclusively for CILS exam packages.",
    breadcrumb: "CILS Exam Credit Pricing",
    creditUnit: "CILS credit",
    baseCardTitle: "CILS Base Credit Price & Limits",
    baseCardDescription:
      "Set the standard per-test credit rate and quantity boundaries for CILS exam packs.",
    basePriceLabel: "Base Price per CILS Credit",
    thresholdLabel: "CILS Package Threshold Limits",
    thresholdHint: "Controls minimum & maximum CILS order quantities",
    minCreditsLabel: "Min CILS Credits / Pack",
    maxOrderLabel: "Max CILS Order Cap",
    tiersTitle: "CILS Bulk Discount Thresholds",
    tiersDescription:
      "Automatic volume discounts applied when students reach each CILS credit threshold.",
    savingsTitle: "CILS Tier Savings Breakdown",
    tierChipSuffix: "CILS Credits",
  },
};
