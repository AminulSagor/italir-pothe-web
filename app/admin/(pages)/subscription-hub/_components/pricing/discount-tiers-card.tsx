"use client";

import { Percent, Plus, Trash2 } from "lucide-react";

import LabeledField from "@/components/UI/inputs/labeled-field";
import ToggleSwitch from "@/components/UI/inputs/toggle-switch";
import { formatEuro } from "@/utils/currency.util";
import type {
  CreditPricingCopy,
  DiscountTier,
} from "@/types/subscription-hub/credit-pricing.type";

import { getTierSavings, getTierUnitPrice } from "../../_utils/credit-pricing.util";
import StoreProductFields from "./store-product-fields";

interface DiscountTiersCardProps {
  tiers: DiscountTier[];
  basePrice: number;
  copy: CreditPricingCopy;
  /** Shows the store product fields of every pack. */
  showStoreProducts?: boolean;
  onUpdate: (id: string, patch: Partial<DiscountTier>) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
}

const DiscountTiersCard = ({
  tiers,
  basePrice,
  copy,
  showStoreProducts = false,
  onUpdate,
  onAdd,
  onRemove,
}: DiscountTiersCardProps) => {
  return (
    <section className="rounded-3xl border border-[#DCE5D6] bg-white p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDE2CC] text-[#B45309]">
          <Percent className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-[#202420]">{copy.tiersTitle}</h2>
          <p className="text-xs text-[#657069]">{copy.tiersDescription}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-full bg-[#C8F5A0] px-4 text-xs font-bold text-[#2E5A12] hover:bg-[#B5EC85]"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Tier
      </button>

      <div className="mt-4 space-y-3">
        {tiers.map((tier, index) => (
          <div
            key={tier.id}
            className={`rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4 ${
              tier.enabled ? "" : "opacity-60"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-[#DDE3DD] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#202420]">
                  Tier {index + 1}
                </span>
                <span className="text-xs font-semibold text-[#3F7A12]">
                  {formatEuro(getTierUnitPrice(basePrice, tier.discount))} / credit
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ToggleSwitch
                  checked={tier.enabled}
                  onChange={(enabled) => onUpdate(tier.id, { enabled })}
                  label={`Tier ${index + 1} enabled`}
                />
                <button
                  type="button"
                  aria-label={`Delete tier ${index + 1}`}
                  onClick={() => onRemove(tier.id)}
                  className="rounded-full p-1.5 text-[#B42318] hover:bg-[#FDE2E0]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <LabeledField
                label={showStoreProducts ? "Credits in Pack" : "Min Credits"}
                type="number"
                value={tier.minCredits}
                onChange={(event) =>
                  onUpdate(tier.id, { minCredits: Number(event.target.value) || 0 })
                }
              />
              <LabeledField
                label="Discount (%)"
                type="number"
                suffix="%"
                value={tier.discount}
                onChange={(event) =>
                  onUpdate(tier.id, { discount: Number(event.target.value) || 0 })
                }
              />
            </div>
            {showStoreProducts && (
              <>
                <StoreProductFields
                  value={tier}
                  onChange={(value) => onUpdate(tier.id, value)}
                />
                {getTierSavings(basePrice, [{ ...tier, enabled: true }]).map(
                  ({ id, total }) => (
                    <p key={id} className="mt-2 text-xs text-[#657069]">
                      Set the store price to{" "}
                      <span className="font-bold text-[#202420]">
                        {formatEuro(total)}
                      </span>
                    </p>
                  ),
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiscountTiersCard;
