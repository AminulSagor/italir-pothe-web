"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import { creditPricingMock } from "@/mock/subscription-hub/credit-pricing.mock";
import { creditPricingSchema } from "@/schema/subscription-hub/credit-pricing.schema";
import {
  getCefrPricing,
  updateCefrPricing,
} from "@/service/subscription-hub/cefr-credits.service";
import type {
  CreditPricingConfig,
  DiscountTier,
} from "@/types/subscription-hub/credit-pricing.type";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

import { getErrorMessage } from "../_utils/error-message.util";

/** CEFR uses the backend. CILS is still a design with sample data. */
export const useCreditPricing = (program: ExamProgram) => {
  const isLive = program === "cefr";
  const [config, setConfig] = useState<CreditPricingConfig | null>(
    isLive ? null : creditPricingMock[program],
  );
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const load = useCallback(async () => {
    if (!isLive) return;

    try {
      setConfig(await getCefrPricing());
      setLoadError(null);
    } catch (error) {
      setLoadError(getErrorMessage(error));
    }
  }, [isLive]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const edit = (change: (current: CreditPricingConfig) => CreditPricingConfig) =>
    setConfig((current) => (current ? change(current) : current));

  const updateField = <K extends keyof CreditPricingConfig>(
    key: K,
    value: CreditPricingConfig[K],
  ) => edit((current) => ({ ...current, [key]: value }));

  const updateFields = (patch: Partial<CreditPricingConfig>) =>
    edit((current) => ({ ...current, ...patch }));

  const updateTier = (id: string, patch: Partial<DiscountTier>) =>
    edit((current) => ({
      ...current,
      tiers: current.tiers.map((tier) =>
        tier.id === id ? { ...tier, ...patch } : tier,
      ),
    }));

  const addTier = () =>
    edit((current) => {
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
    edit((current) => ({
      ...current,
      tiers: current.tiers.filter((tier) => tier.id !== id),
    }));

  const resetDefaults = () => {
    const defaults = creditPricingMock[program];

    if (!isLive) {
      setConfig(defaults);
      toast.success("Pricing reset to defaults");
      return;
    }

    // Keep the saved tiers and product IDs of packs that stay the same size.
    edit((current) => ({
      ...current,
      ...defaults,
      freeTrial: current.freeTrial,
      tiers: defaults.tiers.map((tier) => {
        const saved = current.tiers.find(
          (item) => item.minCredits === tier.minCredits,
        );

        return saved ? { ...saved, ...tier, id: saved.id } : tier;
      }),
    }));
    toast.success("Default values filled in. Publish to save them.");
  };

  const saveDraft = () => toast.success("Draft saved");

  const publish = async () => {
    const result = creditPricingSchema.safeParse(config);

    if (!config || !result.success) {
      toast.error(result.error?.issues[0]?.message ?? "Check pricing values");
      return;
    }

    if (!isLive) {
      toast.success("Pricing published");
      return;
    }

    setIsSaving(true);
    try {
      setConfig(await updateCefrPricing(config));
      toast.success("Pricing published");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return {
    isLive,
    config,
    loadError,
    reload: load,
    isSaving,
    updateField,
    updateFields,
    updateTier,
    addTier,
    removeTier,
    resetDefaults,
    saveDraft,
    publish,
  };
};
