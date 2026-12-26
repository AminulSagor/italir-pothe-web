import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";

interface SectionCardProps {
  icon: LucideIcon;
  title: string;
  badge?: string;
  subtitle?: string;
  meta?: ReactNode;
  children: ReactNode;
}

const SectionCard = ({ icon: Icon, title, badge, subtitle, meta, children }: SectionCardProps) => {
  return (
    <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EEF1EE] pb-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2E5A12] text-white">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold text-[#202420]">
              {title}
              {badge && <ToneBadge tone="lime">{badge}</ToneBadge>}
            </h2>
            {subtitle && <p className="text-xs text-[#657069]">{subtitle}</p>}
          </div>
        </div>
        {meta && <div className="text-xs font-bold text-[#3F7A12]">{meta}</div>}
      </div>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
};

export default SectionCard;
