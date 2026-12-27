import { Check } from "lucide-react";

interface StepIndicatorProps {
  steps: [string, string];
  current: 1 | 2;
}

const StepIndicator = ({ steps, current }: StepIndicatorProps) => {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[#DDE3DD] bg-white px-3 py-1.5">
      {steps.map((label, index) => {
        const step = index + 1;
        const isDone = step < current;
        const isActive = step === current;

        return (
          <div key={label} className="flex items-center gap-3">
            {index > 0 && (
              <span className="h-1 w-14 overflow-hidden rounded-full bg-[#E4E9E4]">
                <span
                  className={`block h-full rounded-full bg-[#2E5A12] ${current === 2 ? "w-full" : "w-1/2"}`}
                />
              </span>
            )}
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#202420]">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                  isDone
                    ? "bg-[#C8F5A0] text-[#2E5A12]"
                    : isActive
                      ? "bg-[#2E5A12] text-white"
                      : "border border-[#DDE3DD] text-[#657069]"
                }`}
              >
                {isDone ? <Check className="h-3 w-3" /> : step}
              </span>
              <span className={isActive || isDone ? "" : "text-[#657069]"}>{label}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
