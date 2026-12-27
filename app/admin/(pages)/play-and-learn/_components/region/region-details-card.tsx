"use client";

import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledSelect from "@/components/UI/inputs/labeled-select";
import type { RegionFormValues } from "@/schema/play-and-learn/region.schema";

interface RegionDetailsCardProps {
  title: string;
  badge: string;
  values: RegionFormValues;
  onChange: (patch: Partial<RegionFormValues>) => void;
  labels: { title: string; category: string; capacity: string; status: string };
}

const RegionDetailsCard = ({ title, badge, values, onChange, labels }: RegionDetailsCardProps) => {
  return (
    <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#202420]">{title}</h2>
        <span className="text-[10px] font-bold uppercase tracking-wide text-[#3F7A12]">{badge}</span>
      </div>
      <div className="mt-4 space-y-4">
        <LabeledField
          label={labels.title}
          value={values.title}
          onChange={(event) => onChange({ title: event.target.value })}
          placeholder="e.g. Mercato & Botteghe"
        />
        <LabeledField
          label={labels.category}
          value={values.category}
          onChange={(event) => onChange({ category: event.target.value })}
          placeholder="e.g. Shopping & Markets"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <LabeledSelect
            label={labels.capacity}
            value={String(values.capacity)}
            onChange={(event) => onChange({ capacity: Number(event.target.value) })}
            options={[
              { value: "2", label: "2 Milestone Nodes" },
              { value: "3", label: "3 Milestone Nodes" },
            ]}
          />
          <LabeledSelect
            label={labels.status}
            value={values.status}
            onChange={(event) => onChange({ status: event.target.value === "live" ? "live" : "draft" })}
            options={[
              { value: "draft", label: "Draft (Admin Only)" },
              { value: "live", label: "Live (Learners)" },
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default RegionDetailsCard;
