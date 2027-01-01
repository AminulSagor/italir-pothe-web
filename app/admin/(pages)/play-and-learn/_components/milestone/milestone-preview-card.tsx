import { Layers } from "lucide-react";

import type { MilestoneFormValues } from "@/schema/play-and-learn/milestone.schema";

import MapIcon from "../shared/map-icon";
import PlayBadge from "../shared/play-badge";

interface MilestonePreviewCardProps {
  number: number;
  position: number;
  regionTitle: string;
  values: MilestoneFormValues;
}

const MilestonePreviewCard = ({ number, position, regionTitle, values }: MilestonePreviewCardProps) => {
  return (
    <section className="rounded-3xl border border-[#D7DCD0] bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wide text-[#41493B]">Live Milestone Preview</p>
        <PlayBadge tone={values.status === "live" ? "lime" : "gray"}>{values.status}</PlayBadge>
      </div>
      <div className="rounded-3xl border-2 border-b-4 border-[#1E4F00] bg-[#EAFCE0] p-4">
        <div className="flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-b-4 border-[#1E4F00] bg-[#84FB42] text-[#1E4F00]">
            <MapIcon name={values.iconName} className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-[#41493B]">
              <span className="rounded-full bg-[#FFDCBE] px-2 py-0.5 text-[#6B3D00]">Node #{number}</span>
              {regionTitle}
            </p>
            <p className="mt-1 truncate text-lg font-bold text-[#1A1C1C]">{values.title || "Untitled Milestone"}</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-[#41493B]">{values.description || "Describe what learners practice here."}</p>
        <div className="mt-4 flex items-center justify-between border-t border-[#C1C9B6] pt-3 text-[11px]">
          <span className="flex items-center gap-1.5 font-bold text-[#1E4F00]">
            <Layers className="h-3.5 w-3.5" />
            Sequence Position {position}
          </span>
          <span className="rounded-full border border-[#D7DCD0] bg-white px-2 py-0.5 font-bold text-[#41493B]">
            4 Skill Modes
          </span>
        </div>
      </div>
    </section>
  );
};

export default MilestonePreviewCard;
