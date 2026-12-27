interface BlockLabelProps {
  label: string;
  hint?: string;
}

const BlockLabel = ({ label, hint }: BlockLabelProps) => {
  return (
    <p className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
      {label}
      {hint && <span className="font-semibold normal-case text-[#657069]">{hint}</span>}
    </p>
  );
};

export default BlockLabel;
