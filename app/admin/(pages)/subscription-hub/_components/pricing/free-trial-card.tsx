"use client";

import { Gift } from "lucide-react";

import LabeledField from "@/components/UI/inputs/labeled-field";
import ToggleSwitch from "@/components/UI/inputs/toggle-switch";
import type { FreeTrialConfig } from "@/types/subscription-hub/credit-pricing.type";

interface FreeTrialCardProps {
  freeTrial: FreeTrialConfig;
  onChange: (value: FreeTrialConfig) => void;
}

const FreeTrialCard = ({ freeTrial, onChange }: FreeTrialCardProps) => {
  return (
    <section className="rounded-3xl border border-[#DCE5D6] bg-white p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8F5A0] text-[#2E5A12]">
          <Gift className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-[#202420]">Free Trial Credit</h2>
          <p className="text-xs text-[#657069]">
            Set how many free tests each new student can take.
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="text-[11px] font-bold uppercase text-[#2E5A12]">
          {freeTrial.active ? "Active" : "Paused"}
        </span>
        <ToggleSwitch
          checked={freeTrial.active}
          onChange={(active) => onChange({ ...freeTrial, active })}
          label="Free trial active"
        />
      </div>

      <div className="mt-5 border-t border-[#EEF1EE] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase text-[#3A433C]">
            Free Trial Credit
          </p>
          <p className="text-xs text-[#657069]">
            Controls how many free credits for trial will be given
          </p>
        </div>
        <LabeledField
          label="Trial Credit Limit"
          type="number"
          min={0}
          value={freeTrial.creditLimit}
          onChange={(event) =>
            onChange({
              ...freeTrial,
              creditLimit: Number(event.target.value) || 0,
            })
          }
          wrapperClassName="mt-3"
        />
      </div>
    </section>
  );
};

export default FreeTrialCard;
