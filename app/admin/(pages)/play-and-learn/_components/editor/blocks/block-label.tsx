import type { ReactNode } from "react";

interface BlockLabelProps {
  label: string;
  hint?: ReactNode;
}

const BlockLabel = ({ label, hint }: BlockLabelProps) => {
  return (
    <span className="flex items-center justify-between gap-2 text-xs font-bold text-[#1A1C1C]">
      {label}
      {hint && <span className="text-[10px] uppercase tracking-wide text-[#1E4F00]">{hint}</span>}
    </span>
  );
};

export default BlockLabel;
