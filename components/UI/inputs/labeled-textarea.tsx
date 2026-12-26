import { TextareaHTMLAttributes } from "react";

interface LabeledTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  wrapperClassName?: string;
}

const LabeledTextarea = ({
  label,
  hint,
  wrapperClassName = "",
  className = "",
  rows = 3,
  ...props
}: LabeledTextareaProps) => {
  return (
    <label className={`block space-y-1.5 ${wrapperClassName}`}>
      <span className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
        {label}
        {hint && <span className="font-semibold normal-case text-[#3F7A12]">{hint}</span>}
      </span>
      <textarea
        rows={rows}
        className={`w-full resize-y rounded-xl border border-[#DDE3DD] bg-white px-3 py-2.5 text-sm text-[#202420] outline-none placeholder:text-[#9AA39C] focus:border-[#2E5A12] ${className}`}
        {...props}
      />
    </label>
  );
};

export default LabeledTextarea;
