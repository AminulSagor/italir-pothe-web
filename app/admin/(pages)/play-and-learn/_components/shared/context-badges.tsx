import { Flag, Map, TriangleAlert } from "lucide-react";

interface ContextBadgesProps {
  area: string;
  milestone: string;
  draftNotice?: string;
}

const ContextBadges = ({ area, milestone, draftNotice }: ContextBadgesProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {draftNotice && (
        <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#FEF6D8] px-3 text-[10px] font-bold uppercase tracking-wide text-[#8A6A00]">
          <TriangleAlert className="h-3 w-3" />
          {draftNotice}
        </span>
      )}
      <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#DDE3DD] bg-white px-3 text-[10px] font-bold uppercase tracking-wide text-[#202420]">
        <Map className="h-3 w-3" />
        {area}
      </span>
      <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#202420] px-3 text-[10px] font-bold uppercase tracking-wide text-white">
        <Flag className="h-3 w-3" />
        {milestone}
      </span>
    </div>
  );
};

export default ContextBadges;
