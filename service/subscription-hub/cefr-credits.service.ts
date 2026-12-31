import { serviceClient } from "@/service/base/service_client";
import type { CefrPurchasesResponse } from "@/types/subscription-hub/cefr-purchase.type";
import type { CreditPricingConfig } from "@/types/subscription-hub/credit-pricing.type";
import { isValidUuid } from "@/utils/uuid";

export const getCefrPricing = () =>
  serviceClient.get<CreditPricingConfig>("/admin/cefr/pricing");

export const updateCefrPricing = (config: CreditPricingConfig) =>
  serviceClient.put<CreditPricingConfig>("/admin/cefr/pricing", {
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

export const getCefrPurchases = (query: {
  search: string;
  page: number;
  limit: number;
}) => {
  const params = new URLSearchParams({
    page: String(query.page),
    limit: String(query.limit),
  });
  const search = query.search.trim();
  if (search) params.set("search", search);

  return serviceClient.get<CefrPurchasesResponse>(
    `/admin/cefr/purchases?${params.toString()}`,
  );
};
