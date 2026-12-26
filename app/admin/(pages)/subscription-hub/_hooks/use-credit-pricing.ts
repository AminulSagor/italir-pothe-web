"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { creditPricingMock } from "@/mock/subscription-hub/credit-pricing.mock";
import { creditPricingSchema } from "@/schema/subscription-hub/credit-pricing.schema";
import type {
  CreditPricingConfig,
  DiscountTier,
} from "@/types/subscription-hub/credit-pricing.type";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

export const useCreditPricing = (program: ExamProgram) => {
  const [config, setConfig] = useState<CreditPricingConfig>(
    creditPricingMock[program],
  );

  const updateField = <K extends keyof CreditPricingConfig>(
    key: K,
    value: CreditPricingConfig[K],
  ) => setConfig((current) => ({ ...current, [key]: value }));

  const updateTier = (id: string, patch: Partial<DiscountTier>) =>
    setConfig((current) => ({
      ...current,
      tiers: current.tiers.map((tier) =>
        tier.id === id ? { ...tier, ...patch } : tier,
      ),
    }));

  const addTier = () =>
    setConfig((current) => {
      const last = current.tiers[current.tiers.length - 1];

      return {
        ...current,
        tiers: [
          ...current.tiers,
          {
            id: `${program}-t${Date.now()}`,
            minCredits: last ? last.minCredits * 2 : 5,
            discount: last ? Math.min(last.discount + 5, current.maxDiscountCap) : 5,
            enabled: true,
          },
        ],
      };
    });

  const removeTier = (id: string) =>
    setConfig((current) => ({
      ...current,
      tiers: current.tiers.filter((tier) => tier.id !== id),
    }));

  const resetDefaults = () => {
    setConfig(creditPricingMock[program]);
    toast.success("Pricing reset to defaults");
  };

  const saveDraft = () => toast.success("Draft saved");

  const publish = () => {
    const result = creditPricingSchema.safeParse(config);

    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check pricing values");
      return;
    }

    toast.success("Pricing published");
  };

  return {
    config,
    updateField,
    updateTier,
    addTier,
    removeTier,
    resetDefaults,
    saveDraft,
    publish,
  };
};
