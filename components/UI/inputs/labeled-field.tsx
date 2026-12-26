import { InputHTMLAttributes, ReactNode } from "react";

interface LabeledFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  wrapperClassName?: string;
}

const LabeledField = ({
  label,
  prefix,
  suffix,
  wrapperClassName = "",
  className = "",
  ...props
}: LabeledFieldProps) => {
  return (
    <label className={`block space-y-1.5 ${wrapperClassName}`}>
      <span className="text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
        {label}
      </span>
      <span className="flex h-11 items-center gap-2 rounded-xl border border-[#DDE3DD] bg-white px-3 focus-within:border-[#2E5A12]">
        {prefix && <span className="text-sm text-[#657069]">{prefix}</span>}
        <input
          className={`w-full bg-transparent text-sm font-semibold text-[#202420] outline-none placeholder:font-normal placeholder:text-[#9AA39C] ${className}`}
          {...props}
        />
        {suffix && (
          <span className="whitespace-nowrap text-xs text-[#657069]">
            {suffix}
          </span>
        )}
      </span>
    </label>
  );
};

export default LabeledField;
