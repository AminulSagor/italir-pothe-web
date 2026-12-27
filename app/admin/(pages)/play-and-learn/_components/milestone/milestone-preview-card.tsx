import { Layers, type LucideIcon } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";

interface MilestonePreviewCardProps {
  icon: LucideIcon;
  sequence: number;
  regionTitle: string;
  title: string;
  description: string;
}

const MilestonePreviewCard = ({ icon: Icon, sequence, regionTitle, title, description }: MilestonePreviewCardProps) => {
  return (
    <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">Live Milestone Preview</p>
        <ToneBadge tone="lime">Ready to Publish</ToneBadge>
      </div>
      <div className="rounded-2xl border-2 border-[#2E5A12] bg-[#EEFBE3] p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-[#2E5A12] bg-[#B5F27A] text-[#1F3D0C]">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
              <span className="rounded-full bg-[#FDE2CC] px-2 py-0.5 text-[#B45309]">Node #{sequence}</span>
              {regionTitle}
            </p>
            <p className="mt-1 truncate text-lg font-bold text-[#202420]">{title || "Untitled Milestone"}</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#3A433C]">{description || "Describe what learners practice here."}</p>
        <div className="mt-4 flex items-center justify-between border-t border-[#CFE6BC] pt-3 text-[11px]">
          <span className="flex items-center gap-1.5 font-semibold text-[#2E5A12]">
            <Layers className="h-3.5 w-3.5" />
            Sequence Position {sequence}
          </span>
          <span className="rounded-full border border-[#DDE3DD] bg-white px-2 py-0.5 font-semibold text-[#3A433C]">
            4 Skill Modes
          </span>
        </div>
      </div>
    </section>
  );
};

export default MilestonePreviewCard;
