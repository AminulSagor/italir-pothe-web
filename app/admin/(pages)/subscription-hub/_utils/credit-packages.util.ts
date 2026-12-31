import type { CreditPricingConfig } from "@/types/subscription-hub/credit-pricing.type";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

import { getTierSavings, getTierUnitPrice } from "./credit-pricing.util";

export interface CreditPackageRow {
  id: string;
  name: string;
  program: ExamProgram;
  minCredits: number;
  basePrice: number;
  discount: number;
  unitPrice: number;
  total: number;
  savings: number;
  active: boolean;
}

/** One row for every discount tier of a program. */
export const getCreditPackages = (
  config: CreditPricingConfig,
): CreditPackageRow[] =>
  config.tiers.flatMap((tier, index) =>
    getTierSavings(config.basePrice, [{ ...tier, enabled: true }]).map(
      ({ total, savings }) => ({
        id: tier.id,
        name: `${config.program.toUpperCase()} Tier ${index + 1}`,
        program: config.program,
        minCredits: tier.minCredits,
        basePrice: config.basePrice,
        discount: tier.discount,
        unitPrice: getTierUnitPrice(config.basePrice, tier.discount),
        total,
        savings,
        active: tier.enabled,
      }),
    ),
  );
