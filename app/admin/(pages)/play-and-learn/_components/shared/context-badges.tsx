import { Flag, Map } from "lucide-react";

import { getAreaLabel, getMilestoneLabel, type MilestonePlace } from "../../_utils/milestone-lookup.util";

interface ContextBadgesProps {
  place: MilestonePlace;
  notice?: { label: string; waiting: boolean };
}

const SHAPE =
  "inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-[10px] font-bold uppercase tracking-wide";

const ContextBadges = ({ place, notice }: ContextBadgesProps) => {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {notice && (
        <span className={`${SHAPE} border-[#C1C9B6] bg-[#EBECE9] text-[#41493B]`}>
          <span className={`h-1.5 w-1.5 rounded-full ${notice.waiting ? "bg-[#EAB308]" : "bg-[#2B6C00]"}`} />
          {notice.label}
        </span>
      )}
      <span className={`${SHAPE} border-[#D7DCD0] bg-white text-[#1A1C1C]`}>
        <Map className="h-3 w-3" />
        {getAreaLabel(place.region)}
      </span>
      <span className={`${SHAPE} border-[#1A1C1C] bg-[#1A1C1C] text-white`}>
        <Flag className="h-3 w-3" />
        {getMilestoneLabel(place.milestone)}
      </span>
    </div>
  );
};

export default ContextBadges;
