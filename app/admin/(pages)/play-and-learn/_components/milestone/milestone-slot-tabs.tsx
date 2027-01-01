"use client";

interface MilestoneSlotTabsProps {
  configured: number;
  capacity: number;
  activeIndex: number;
  onChange: (index: number) => void;
}

/** Places are filled in order, so only the first empty one can be opened. */
const MilestoneSlotTabs = ({ configured, capacity, activeIndex, onChange }: MilestoneSlotTabsProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-[#D7DCD0] bg-white px-2 py-1.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {Array.from({ length: capacity }, (_, index) => {
          const isReady = index < configured;
          const isActive = index === activeIndex;

          return (
            <button
              key={index}
              type="button"
              disabled={index > configured}
              title={index > configured ? "Set up the milestone before this one first" : undefined}
              onClick={() => onChange(index)}
              className={`inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-50 ${
                isActive ? "bg-[#1E4F00] text-white" : "bg-white text-[#41493B] hover:bg-[#F3F4F3]"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isReady ? "bg-[#84FB42]" : "bg-[#C1C9B6]"}`} />
              Milestone {index + 1}
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] ${
                  isReady ? "bg-[#84FB42] text-[#1E4F00]" : "bg-[#EBECE9] text-[#41493B]"
                }`}
              >
                {isReady ? "Ready" : "Unconfigured"}
              </span>
            </button>
          );
        })}
      </div>
      <span className="pr-3 text-xs font-bold text-[#41493B]">
        {configured} of {capacity} configured
      </span>
    </div>
  );
};

export default MilestoneSlotTabs;
