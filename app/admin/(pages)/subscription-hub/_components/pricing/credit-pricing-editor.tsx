"use client";

import { BadgeCheck, RotateCcw, Save, Upload } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import Button from "@/components/UI/buttons/button";
import PageHeader from "@/components/UI/headers/page-header";
import { creditPricingCopyMock } from "@/mock/subscription-hub/credit-pricing.mock";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

import { useCreditPricing } from "../../_hooks/use-credit-pricing";
import BasePriceCard from "./base-price-card";
import DiscountTiersCard from "./discount-tiers-card";
import TierSavingsCard from "./tier-savings-card";

interface CreditPricingEditorProps {
  program: ExamProgram;
}

const CreditPricingEditor = ({ program }: CreditPricingEditorProps) => {
  const copy = creditPricingCopyMock[program];
  const {
    config,
    updateField,
    updateTier,
    addTier,
    removeTier,
    resetDefaults,
    saveDraft,
    publish,
  } = useCreditPricing(program);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-[#657069]">
          Store & Billing <span className="mx-1">›</span>
          <span className="font-semibold text-[#2E5A12]">{copy.breadcrumb}</span>
        </p>
        <ToneBadge tone="lime" icon={<span className="h-1.5 w-1.5 rounded-full bg-[#2E5A12]" />}>
          {copy.syncedLabel}
        </ToneBadge>
      </div>

      <PageHeader
        title={copy.title}
        description={copy.description}
        badge={
          program === "cils" ? (
            <ToneBadge tone="lime" icon={<BadgeCheck className="h-3 w-3" />}>
              CILS Exam Packages
            </ToneBadge>
          ) : undefined
        }
        actions={
          <>
            <Button variant="outline" size="sm" onClick={resetDefaults}>
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
              Reset Defaults
            </Button>
            <Button variant="outline" size="sm" onClick={saveDraft}>
              <Save className="mr-1.5 h-3.5 w-3.5" />
              Save Draft
            </Button>
            <Button variant="forest" size="sm" onClick={publish}>
              <Upload className="mr-1.5 h-3.5 w-3.5" />
              Save & Publish Pricing
            </Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <BasePriceCard config={config} copy={copy} onChange={updateField} />
          <DiscountTiersCard
            tiers={config.tiers}
            basePrice={config.basePrice}
            copy={copy}
            onUpdate={updateTier}
            onAdd={addTier}
            onRemove={removeTier}
          />
        </div>
        <div className="xl:sticky xl:top-6 xl:self-start">
          <TierSavingsCard basePrice={config.basePrice} tiers={config.tiers} copy={copy} />
        </div>
      </div>
    </div>
  );
};

export default CreditPricingEditor;
