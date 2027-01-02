"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import {
  getExamPricing,
  updateExamPricing,
} from "@/service/subscription-hub/exam-credits.service";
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

const PROGRAMS: ExamProgram[] = ["cefr", "cils"];

type PricingConfigs = Record<ExamProgram, CreditPricingConfig | null>;

export const useCreditPackages = () => {
  const [configs, setConfigs] = useState<PricingConfigs>({
    cefr: null,
    cils: null,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [track, setTrack] = useState<PackageTrackFilter>("all");
  const [status, setStatus] = useState<PackageStatusFilter>("all");
  const [search, setSearch] = useState("");

  const showConfig = useCallback(
    (config: CreditPricingConfig) =>
      setConfigs((current) => ({ ...current, [config.program]: config })),
    [],
  );

  const load = useCallback(
    async (program: ExamProgram) => {
      try {
        showConfig(await getExamPricing(program));
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    },
    [showConfig],
  );

  useEffect(() => {
    PROGRAMS.forEach((program) => void load(program));
  }, [load]);

  const packages = useMemo(
    () =>
      PROGRAMS.flatMap((program) => {
        const config = configs[program];
        return config ? getCreditPackages(config) : [];
      }),
    [configs],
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
    if (isSaving) return;

    setIsSaving(true);
    try {
      // Start from the saved prices, so an open page never restores old ones.
      const saved = await getExamPricing(row.program);
      showConfig(await updateExamPricing(toggleTier(saved, row.id)));
      toast.success(`${row.name} updated`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return {
    configs,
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
