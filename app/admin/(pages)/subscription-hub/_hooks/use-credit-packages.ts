"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import { creditPricingMock } from "@/mock/subscription-hub/credit-pricing.mock";
import {
  getCefrPricing,
  updateCefrPricing,
} from "@/service/subscription-hub/cefr-credits.service";
import type { CreditPricingConfig } from "@/types/subscription-hub/credit-pricing.type";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

import {
  getCreditPackages,
  type CreditPackageRow,
} from "../_utils/credit-packages.util";
import { getErrorMessage } from "../_utils/error-message.util";

export type PackageTrackFilter = "all" | ExamProgram;
export type PackageStatusFilter = "all" | "active" | "paused";

const toggleTier = (
  config: CreditPricingConfig,
  id: string,
): CreditPricingConfig => ({
  ...config,
  tiers: config.tiers.map((tier) =>
    tier.id === id ? { ...tier, enabled: !tier.enabled } : tier,
  ),
});

/** CEFR uses the backend. CILS is still a design with sample data. */
export const useCreditPackages = () => {
  const [cefr, setCefr] = useState<CreditPricingConfig | null>(null);
  const [cils, setCils] = useState<CreditPricingConfig>(creditPricingMock.cils);
  const [isSaving, setIsSaving] = useState(false);
  const [track, setTrack] = useState<PackageTrackFilter>("all");
  const [status, setStatus] = useState<PackageStatusFilter>("all");
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    try {
      setCefr(await getCefrPricing());
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const packages = useMemo(
    () => [
      ...(cefr ? getCreditPackages(cefr) : []),
      ...getCreditPackages(cils),
    ],
    [cefr, cils],
  );

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return packages.filter(
      (item) =>
        (track === "all" || item.program === track) &&
        (status === "all" || item.active === (status === "active")) &&
        `${item.name} ${item.minCredits}+ credits`.toLowerCase().includes(query),
    );
  }, [packages, search, status, track]);

  const counts = {
    all: packages.length,
    cefr: packages.filter((item) => item.program === "cefr").length,
    cils: packages.filter((item) => item.program === "cils").length,
    active: packages.filter((item) => item.active).length,
  };

  const toggleActive = async (row: CreditPackageRow) => {
    if (row.program === "cils") {
      setCils((current) => toggleTier(current, row.id));
      toast.success(`${row.name} ${row.active ? "paused" : "resumed"}`);
      return;
    }

    if (isSaving) return;

    setIsSaving(true);
    try {
      // Start from the saved prices, so an open page never restores old ones.
      setCefr(
        await updateCefrPricing(toggleTier(await getCefrPricing(), row.id)),
      );
      toast.success(`${row.name} updated`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return {
    configs: { cefr, cils },
    rows,
    counts,
    track,
    setTrack,
    status,
    setStatus,
    search,
    setSearch,
    toggleActive,
  };
};
