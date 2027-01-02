import { serviceClient } from "@/service/base/service_client";
import type { CreditPricingConfig } from "@/types/subscription-hub/credit-pricing.type";
import type { ExamPurchasesResponse } from "@/types/subscription-hub/exam-purchase.type";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";
import { isValidUuid } from "@/utils/uuid";

export const getExamPricing = (program: ExamProgram) =>
  serviceClient.get<CreditPricingConfig>(`/admin/${program}/pricing`);

export const updateExamPricing = (config: CreditPricingConfig) =>
  serviceClient.put<CreditPricingConfig>(`/admin/${config.program}/pricing`, {
    active: config.active,
    basePrice: config.basePrice,
    maxDiscountCap: config.maxDiscountCap,
    minCreditsPerPack: config.minCreditsPerPack,
    maxOrderCap: config.maxOrderCap,
    freeTrial: config.freeTrial,
    googleProductId: config.googleProductId ?? null,
    appleProductId: config.appleProductId ?? null,
    tiers: config.tiers.map((tier) => ({
      // New tiers only have a temporary ID in the browser.
      ...(isValidUuid(tier.id) ? { id: tier.id } : {}),
      minCredits: tier.minCredits,
      discount: tier.discount,
      enabled: tier.enabled,
      googleProductId: tier.googleProductId ?? null,
      appleProductId: tier.appleProductId ?? null,
    })),
  });

export const getExamPurchases = (
  program: ExamProgram,
  query: { search: string; page: number; limit: number },
) => {
  const params = new URLSearchParams({
    page: String(query.page),
    limit: String(query.limit),
  });
  const search = query.search.trim();
  if (search) params.set("search", search);

  return serviceClient.get<ExamPurchasesResponse>(
    `/admin/${program}/purchases?${params.toString()}`,
  );
};
