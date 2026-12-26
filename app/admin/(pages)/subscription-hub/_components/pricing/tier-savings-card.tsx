import { formatEuro } from "@/utils/currency.util";
import type {
  CreditPricingCopy,
  DiscountTier,
} from "@/types/subscription-hub/credit-pricing.type";

import { getTierSavings } from "../../_utils/credit-pricing.util";

interface TierSavingsCardProps {
  basePrice: number;
  tiers: DiscountTier[];
  copy: CreditPricingCopy;
}

const TierSavingsCard = ({ basePrice, tiers, copy }: TierSavingsCardProps) => {
  const rows = getTierSavings(basePrice, tiers);

  return (
    <section className="rounded-3xl border border-[#DCE5D6] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-bold text-[#202420]">{copy.savingsTitle}</h2>
        <span className="text-[11px] text-[#657069]">At threshold minimums</span>
      </div>
      <div className="mt-4 space-y-2">
        {rows.length === 0 && (
          <p className="rounded-2xl bg-[#F7F9F6] p-4 text-center text-xs text-[#657069]">
            Enable a tier to preview savings.
          </p>
        )}
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-2 rounded-2xl border border-[#E4E9E4] px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#C8F5A0] px-2 py-0.5 text-[10px] font-bold text-[#2E5A12]">
                {row.minCredits}+ {copy.tierChipSuffix}
              </span>
              <span className="text-[11px] text-[#657069]">{row.discount}% off</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-[#3F7A12]">
                Save {formatEuro(row.savings)}
              </span>
              <span className="font-bold text-[#202420]">{formatEuro(row.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TierSavingsCard;
