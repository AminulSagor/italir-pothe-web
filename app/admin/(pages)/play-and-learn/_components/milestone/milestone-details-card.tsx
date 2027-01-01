"use client";

import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledSelect from "@/components/UI/inputs/labeled-select";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import { VISIBILITY_OPTIONS } from "@/constant/play-and-learn.constant";
import type { MilestoneFormValues } from "@/schema/play-and-learn/milestone.schema";

import MapIcon from "../shared/map-icon";

interface MilestoneDetailsCardProps {
  isEdit: boolean;
  values: MilestoneFormValues;
  onChange: (patch: Partial<MilestoneFormValues>) => void;
}

const MilestoneDetailsCard = ({ isEdit, values, onChange }: MilestoneDetailsCardProps) => {
  return (
    <section className="rounded-3xl border border-[#D7DCD0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#1A1C1C]">{isEdit ? "Milestone Configuration" : "Milestone Details"}</h2>
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#2B6C00]">
          {isEdit ? "Customizable" : "Required"}
        </span>
      </div>
      <div className="mt-4 space-y-4">
        <LabeledField
          label={isEdit ? "Milestone Display Name" : "Milestone Title"}
          value={values.title}
          maxLength={120}
          onChange={(event) => onChange({ title: event.target.value })}
          placeholder="e.g. Al Mercato Rionale"
        />
        <LabeledTextarea
          label={isEdit ? "Scenario Description" : "Description"}
          rows={4}
          value={values.description}
          maxLength={500}
          onChange={(event) => onChange({ description: event.target.value })}
          placeholder="What will learners practice in this milestone?"
        />
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wide text-[#41493B]">
            {isEdit ? "Custom Milestone Icon" : "Selected Milestone Icon"}
          </span>
          <div className="flex h-11 items-center justify-between rounded-xl border border-[#D7DCD0] bg-[#F3F4F3] px-3">
            <span className="flex items-center gap-2 text-sm font-bold text-[#1A1C1C]">
              <MapIcon name={values.iconName} className="h-4 w-4 text-[#1E4F00]" />
              {values.iconName}
            </span>
            <span className="text-[11px] font-bold text-[#2B6C00]">Customize on right</span>
          </div>
        </div>
        <LabeledSelect
          label="Publishing Status"
          value={values.status}
          onChange={(event) => onChange({ status: event.target.value === "live" ? "live" : "draft" })}
          options={VISIBILITY_OPTIONS}
        />
      </div>
    </section>
  );
};

export default MilestoneDetailsCard;
