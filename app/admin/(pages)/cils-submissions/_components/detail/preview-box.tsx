import type { ReactNode } from "react";

interface PreviewBoxProps {
  title: string;
  badge: string;
  isBad?: boolean;
  children: ReactNode;
}

/** The answers of one part. */
const PreviewBox = ({ title, badge, isBad = false, children }: PreviewBoxProps) => (
  <div className="min-w-0 space-y-2 rounded-xl border border-[#E4E9E4] bg-[#F7F9F6] p-3">
    <div className="flex items-center justify-between gap-2">
      <p className="text-[11px] font-bold uppercase text-[#3A433C]">{title}</p>
      <span
        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
          isBad ? "bg-[#FDE2E0] text-[#B42318]" : "bg-[#C8F5A0] text-[#2E5A12]"
        }`}
      >
        {badge}
      </span>
    </div>
    {children}
  </div>
);

export default PreviewBox;
