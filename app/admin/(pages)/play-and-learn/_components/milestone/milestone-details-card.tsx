"use client";

import type { LucideIcon } from "lucide-react";

import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { MilestoneFormValues } from "@/schema/play-and-learn/milestone.schema";

interface MilestoneDetailsCardProps {
  isEdit: boolean;
  values: MilestoneFormValues;
  icon: LucideIcon;
  onChange: (patch: Partial<MilestoneFormValues>) => void;
}

const MilestoneDetailsCard = ({ isEdit, values, icon: Icon, onChange }: MilestoneDetailsCardProps) => {
  return (
    <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#202420]">{isEdit ? "Milestone Configuration" : "Milestone Details"}</h2>
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#3F7A12]">
          {isEdit ? "Customizable" : "Required"}
        </span>
      </div>
      <div className="mt-4 space-y-4">
        <LabeledField
          label={isEdit ? "Milestone Display Name" : "Milestone Title"}
          value={values.title}
          onChange={(event) => onChange({ title: event.target.value })}
          placeholder="e.g. Al Mercato Rionale"
        />
        <LabeledTextarea
          label={isEdit ? "Scenario Description" : "Description"}
          rows={4}
          value={values.description}
          onChange={(event) => onChange({ description: event.target.value })}
          placeholder="What will learners practice in this milestone?"
        />
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
            {isEdit ? "Custom Milestone Icon" : "Selected Milestone Icon"}
          </span>
          <div className="flex h-11 items-center justify-between rounded-xl border border-[#DDE3DD] bg-[#F7F9F6] px-3">
            <span className="flex items-center gap-2 text-sm font-semibold text-[#202420]">
              <Icon className="h-4 w-4 text-[#2E5A12]" />
              {values.iconName}
            </span>
            <span className="text-[11px] font-semibold text-[#3F7A12]">Pick on right</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MilestoneDetailsCard;
