import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";

interface EditorCardProps {
  title: string;
  icon: LucideIcon;
  badge?: string;
  badgeTone?: "lime" | "orange" | "gray";
  subtitle?: string;
  children: ReactNode;
}

const EditorCard = ({ title, icon: Icon, badge, badgeTone = "lime", subtitle, children }: EditorCardProps) => {
  return (
    <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C8F5A0] text-[#2E5A12]">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#202420]">{title}</h2>
            {subtitle && <p className="text-[11px] text-[#657069]">{subtitle}</p>}
          </div>
        </div>
        {badge && <ToneBadge tone={badgeTone}>{badge}</ToneBadge>}
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
};

export default EditorCard;
