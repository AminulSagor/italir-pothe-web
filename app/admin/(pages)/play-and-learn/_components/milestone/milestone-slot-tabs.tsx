"use client";

import type { PlayLearnMilestone } from "@/types/play-and-learn/milestone-map.type";

interface MilestoneSlotTabsProps {
  slots: PlayLearnMilestone[];
  activeId: string;
  onChange: (id: string) => void;
}

const MilestoneSlotTabs = ({ slots, activeId, onChange }: MilestoneSlotTabsProps) => {
  const configured = slots.filter((slot) => slot.configured).length;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#EEF1EE] bg-white px-2 py-1.5 shadow-sm">
      <div className="flex flex-wrap items-center gap-1.5">
        {slots.map((slot, index) => {
          const isActive = slot.id === activeId;

          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => onChange(slot.id)}
              className={`inline-flex h-8 items-center gap-2 rounded-full px-3 text-xs font-semibold ${
                isActive
                  ? "bg-[#2E5A12] text-white"
                  : "border border-[#DDE3DD] bg-white text-[#3A433C] hover:bg-[#F4F7F4]"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${slot.configured ? "bg-[#B5F27A]" : "bg-[#C9D1CA]"}`} />
              Milestone {index + 1}
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  slot.configured ? "bg-[#B5F27A] text-[#1F3D0C]" : "bg-[#EEF0EE] text-[#657069]"
                }`}
              >
                {slot.configured ? "Ready" : "Unconfigured"}
              </span>
            </button>
          );
        })}
      </div>
      <span className="pr-3 text-[11px] font-semibold text-[#657069]">
        {configured} of {slots.length} configured
      </span>
    </div>
  );
};

export default MilestoneSlotTabs;
