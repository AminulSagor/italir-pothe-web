"use client";

import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledSelect from "@/components/UI/inputs/labeled-select";
import { VISIBILITY_OPTIONS } from "@/constant/play-and-learn.constant";
import type { RegionFormValues } from "@/schema/play-and-learn/region.schema";

interface RegionDetailsCardProps {
  isEdit: boolean;
  /** Milestones that already exist. The region cannot become smaller. */
  usedPlaces: number;
  values: RegionFormValues;
  onChange: (patch: Partial<RegionFormValues>) => void;
}

const RegionDetailsCard = ({ isEdit, usedPlaces, values, onChange }: RegionDetailsCardProps) => {
  return (
    <section className="rounded-3xl border border-[#D7DCD0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1A1C1C]">{isEdit ? "Region Configuration" : "Region Details"}</h2>
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#2B6C00]">
          {isEdit ? "Customizable" : "Required"}
        </span>
      </div>
      <div className="mt-4 space-y-4">
        <LabeledField
          label={isEdit ? "Region Display Name" : "Region Title"}
          value={values.title}
          maxLength={120}
          onChange={(event) => onChange({ title: event.target.value })}
          placeholder="e.g. Mercato & Botteghe"
        />
        <LabeledField
          label={isEdit ? "Custom Category Tag" : "Scenario Category Tag"}
          value={values.category}
          maxLength={60}
          onChange={(event) => onChange({ category: event.target.value })}
          placeholder="e.g. Shopping & Markets"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <LabeledSelect
            label={isEdit ? "Milestone Capacity" : "Target Milestones"}
            value={String(values.capacity)}
            onChange={(event) => onChange({ capacity: Number(event.target.value) })}
            options={[2, 3]
              .filter((capacity) => capacity >= usedPlaces)
              .map((capacity) => ({ value: String(capacity), label: `${capacity} Milestone Nodes` }))}
          />
          <LabeledSelect
            label={isEdit ? "Publishing Status" : "Initial Status"}
            value={values.status}
            onChange={(event) => onChange({ status: event.target.value === "live" ? "live" : "draft" })}
            options={VISIBILITY_OPTIONS}
          />
        </div>
      </div>
    </section>
  );
};

export default RegionDetailsCard;
