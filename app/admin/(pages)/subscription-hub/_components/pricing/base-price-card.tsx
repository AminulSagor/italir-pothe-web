"use client";

import { Banknote } from "lucide-react";

import LabeledField from "@/components/UI/inputs/labeled-field";
import ToggleSwitch from "@/components/UI/inputs/toggle-switch";
import type {
  CreditPricingConfig,
  CreditPricingCopy,
  StoreProductIds,
} from "@/types/subscription-hub/credit-pricing.type";

import StoreProductFields from "./store-product-fields";

interface BasePriceCardProps {
  config: CreditPricingConfig;
  copy: CreditPricingCopy;
  onChange: <K extends keyof CreditPricingConfig>(
    key: K,
    value: CreditPricingConfig[K],
  ) => void;
  /** Given when real store products are sold. */
  onProductsChange?: (value: StoreProductIds) => void;
}

const toNumber = (value: string): number => Number(value) || 0;

const BasePriceCard = ({
  config,
  copy,
  onChange,
  onProductsChange,
}: BasePriceCardProps) => {
  return (
    <section className="rounded-3xl border border-[#DCE5D6] bg-white p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8F5A0] text-[#2E5A12]">
          <Banknote className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-[#202420]">{copy.baseCardTitle}</h2>
          <p className="text-xs text-[#657069]">{copy.baseCardDescription}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="text-[11px] font-bold uppercase text-[#2E5A12]">
          {config.active ? "Active" : "Paused"}
        </span>
        <ToggleSwitch
          checked={config.active}
          onChange={(value) => onChange("active", value)}
          label="Pricing active"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <LabeledField
          label={copy.basePriceLabel}
          type="number"
          step="0.01"
          prefix="€"
          suffix={`/ ${copy.creditUnit}`}
          value={config.basePrice}
          onChange={(event) => onChange("basePrice", toNumber(event.target.value))}
        />
        <LabeledField
          label="Max Bulk Discount Cap"
          type="number"
          suffix="% max"
          value={config.maxDiscountCap}
          onChange={(event) =>
            onChange("maxDiscountCap", toNumber(event.target.value))
          }
        />
      </div>

      {onProductsChange && (
        <>
          <StoreProductFields value={config} onChange={onProductsChange} />
          <p className="mt-2 text-xs text-[#657069]">
            Product for 1 credit. Students pay the store price, so keep it equal
            to the price here.
          </p>
        </>
      )}

      <div className="mt-5 border-t border-[#EEF1EE] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase text-[#3A433C]">
            {copy.thresholdLabel}
          </p>
          <p className="text-xs text-[#657069]">{copy.thresholdHint}</p>
        </div>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <LabeledField
            label={copy.minCreditsLabel}
            type="number"
            value={config.minCreditsPerPack}
            onChange={(event) =>
              onChange("minCreditsPerPack", toNumber(event.target.value))
            }
          />
          <LabeledField
            label={copy.maxOrderLabel}
            type="number"
            value={config.maxOrderCap}
            onChange={(event) => onChange("maxOrderCap", toNumber(event.target.value))}
          />
        </div>
      </div>
    </section>
  );
};

export default BasePriceCard;
