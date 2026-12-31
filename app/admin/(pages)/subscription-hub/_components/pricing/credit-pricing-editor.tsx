"use client";

import { RotateCcw, Save, Upload } from "lucide-react";

import Button from "@/components/UI/buttons/button";
import PageHeader from "@/components/UI/headers/page-header";
import { creditPricingCopyMock } from "@/mock/subscription-hub/credit-pricing.mock";
import type { ExamProgram } from "@/types/subscription-hub/subscription.type";

import { useCreditPricing } from "../../_hooks/use-credit-pricing";
import BasePriceCard from "./base-price-card";
import DiscountTiersCard from "./discount-tiers-card";
import FreeTrialCard from "./free-trial-card";
import TierSavingsCard from "./tier-savings-card";

interface CreditPricingEditorProps {
  program: ExamProgram;
}

const CreditPricingEditor = ({ program }: CreditPricingEditorProps) => {
  const copy = creditPricingCopyMock[program];
  const {
    isLive,
    config,
    loadError,
    reload,
    isSaving,
    updateField,
    updateFields,
    updateTier,
    addTier,
    removeTier,
    resetDefaults,
    saveDraft,
    publish,
  } = useCreditPricing(program);

  if (!config) {
    return (
      <div className="rounded-3xl border border-[#DCE5D6] bg-white p-10 text-center text-sm text-[#657069]">
        <p>{loadError ?? "Loading pricing..."}</p>
        {loadError && (
          <Button variant="outline" size="sm" className="mt-4" onClick={reload}>
            Try again
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-xs text-[#657069]">
        Store & Billing <span className="mx-1">›</span>
        <span className="font-semibold text-[#2E5A12]">{copy.breadcrumb}</span>
      </p>

      <PageHeader
        title={copy.title}
        description={copy.description}
        backHref="/admin/subscription-hub/created-packages"
        actions={
          <>
            <Button variant="outline" size="sm" onClick={resetDefaults}>
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
              Reset Defaults
            </Button>
            {!isLive && (
              <Button variant="outline" size="sm" onClick={saveDraft}>
                <Save className="mr-1.5 h-3.5 w-3.5" />
                Save Draft
              </Button>
            )}
            <Button variant="forest" size="sm" disabled={isSaving} onClick={publish}>
              <Upload className="mr-1.5 h-3.5 w-3.5" />
              {isSaving ? "Saving..." : "Save & Publish Pricing"}
            </Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <BasePriceCard
            config={config}
            copy={copy}
            onChange={updateField}
            onProductsChange={isLive ? updateFields : undefined}
          />
          <FreeTrialCard
            freeTrial={config.freeTrial}
            onChange={(value) => updateField("freeTrial", value)}
          />
          <DiscountTiersCard
            tiers={config.tiers}
            basePrice={config.basePrice}
            copy={copy}
            showStoreProducts={isLive}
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
