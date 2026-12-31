import { z } from "zod";

const discountTierSchema = z.object({
  id: z.string(),
  minCredits: z.number().int().min(1, "Tier minimum must be at least 1 credit."),
  discount: z
    .number()
    .min(0, "Discount cannot be negative.")
    .max(100, "Discount cannot exceed 100%."),
  enabled: z.boolean(),
  googleProductId: z.string().nullish(),
  appleProductId: z.string().nullish(),
});

export const creditPricingSchema = z
  .object({
    program: z.enum(["cefr", "cils"]),
    active: z.boolean(),
    googleProductId: z.string().nullish(),
    appleProductId: z.string().nullish(),
    basePrice: z.number().positive("Base price must be greater than 0."),
    maxDiscountCap: z.number().min(0).max(100, "Discount cap cannot exceed 100%."),
    minCreditsPerPack: z.number().int().min(1, "Minimum credits must be at least 1."),
    maxOrderCap: z.number().int().min(1, "Order cap must be at least 1."),
    freeTrial: z.object({
      active: z.boolean(),
      creditLimit: z.number().int().min(0, "Trial credit limit cannot be negative."),
    }),
    tiers: z.array(discountTierSchema),
  })
  .refine((value) => value.maxOrderCap >= value.minCreditsPerPack, {
    message: "Max order cap must be greater than the minimum pack size.",
    path: ["maxOrderCap"],
  })
  .refine(
    (value) => value.tiers.every((tier) => tier.discount <= value.maxDiscountCap),
    {
      message: "A tier discount is above the max bulk discount cap.",
      path: ["tiers"],
    },
  );
