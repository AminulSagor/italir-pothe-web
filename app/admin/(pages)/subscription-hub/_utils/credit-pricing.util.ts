import type { DiscountTier } from "@/types/subscription-hub/credit-pricing.type";

export const getTierUnitPrice = (basePrice: number, discount: number): number =>
  Math.round(basePrice * (1 - discount / 100) * 100) / 100;

export interface TierSavingsRow {
  id: string;
  minCredits: number;
  discount: number;
  savings: number;
  total: number;
}

export const getTierSavings = (
  basePrice: number,
  tiers: DiscountTier[],
): TierSavingsRow[] =>
  tiers
    .filter((tier) => tier.enabled)
    .map((tier) => {
      const fullPrice = basePrice * tier.minCredits;
      const total = Math.round(fullPrice * (1 - tier.discount / 100) * 100) / 100;

      return {
        id: tier.id,
        minCredits: tier.minCredits,
        discount: tier.discount,
        savings: Math.round((fullPrice - total) * 100) / 100,
        total,
      };
    });
