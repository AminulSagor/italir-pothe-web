import { Archive, BadgeCheck, CircleCheck, Languages } from "lucide-react";

import StatCard from "@/components/UI/cards/stat-card";
import type { CreditPricingConfig } from "@/types/subscription-hub/credit-pricing.type";
import { formatEuro } from "@/utils/currency.util";

interface PackageStatsProps {
  counts: { all: number; cefr: number; cils: number; active: number };
  configs: { cefr: CreditPricingConfig | null; cils: CreditPricingConfig };
}

const rateCaption = (config: CreditPricingConfig): string =>
  `Max ${config.maxDiscountCap}% cap · ${config.minCreditsPerPack}–${config.maxOrderCap} credits`;

const PackageStats = ({ counts, configs }: PackageStatsProps) => {
  const { cefr, cils } = configs;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Packages"
        value={String(counts.all)}
        caption={`${counts.cefr} CEFR · ${counts.cils} CILS`}
        icon={Archive}
        tone="gray"
      />
      <StatCard
        label="Active Live"
        value={String(counts.active)}
        caption={`${counts.all - counts.active} paused`}
        icon={CircleCheck}
        tone="lime"
      />
      <StatCard
        label="CEFR Base Rate"
        value={cefr ? formatEuro(cefr.basePrice) : "—"}
        caption={cefr ? rateCaption(cefr) : "Not loaded"}
        icon={Languages}
        tone="orange"
      />
      <StatCard
        label="CILS Base Rate"
        value={formatEuro(cils.basePrice)}
        caption={rateCaption(cils)}
        icon={BadgeCheck}
        tone="lime"
      />
    </div>
  );
};

export default PackageStats;
