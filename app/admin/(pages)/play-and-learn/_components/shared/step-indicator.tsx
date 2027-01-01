import { Check } from "lucide-react";

interface StepIndicatorProps {
  steps: [string, string];
  current: 1 | 2;
}

const StepIndicator = ({ steps, current }: StepIndicatorProps) => {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[#D7DCD0] bg-white px-3 py-1.5">
      {steps.map((label, index) => {
        const step = index + 1;
        const isDone = step < current;
        const isActive = step === current;

        return (
          <div key={label} className="flex items-center gap-3">
            {index > 0 && (
              <span className="h-1 w-14 overflow-hidden rounded-full bg-[#D7DCD0]">
                <span
                  className={`block h-full rounded-full bg-[#1E4F00] ${current === 2 ? "w-full" : "w-1/2"}`}
                />
              </span>
            )}
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1A1C1C]">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                  isDone
                    ? "bg-[#ADF683] text-[#1E4F00]"
                    : isActive
                      ? "bg-[#1E4F00] text-white"
                      : "border border-[#D7DCD0] text-[#41493B]"
                }`}
              >
                {isDone ? <Check className="h-3 w-3" /> : step}
              </span>
              <span className={isActive || isDone ? "" : "text-[#41493B]"}>{label}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
