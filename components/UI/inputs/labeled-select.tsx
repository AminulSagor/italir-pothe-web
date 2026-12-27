import { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface LabeledSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  wrapperClassName?: string;
}

const LabeledSelect = ({
  label,
  options,
  wrapperClassName = "",
  className = "",
  ...props
}: LabeledSelectProps) => {
  return (
    <label className={`block space-y-1.5 ${wrapperClassName}`}>
      <span className="text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">{label}</span>
      <span className="relative flex h-11 items-center rounded-xl border border-[#DDE3DD] bg-white focus-within:border-[#2E5A12]">
        <select
          className={`h-full w-full appearance-none bg-transparent pl-3 pr-9 text-sm font-semibold text-[#202420] outline-none ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-[#657069]" />
      </span>
    </label>
  );
};

export default LabeledSelect;
