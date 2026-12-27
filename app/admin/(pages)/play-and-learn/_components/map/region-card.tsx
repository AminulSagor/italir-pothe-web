import Link from "next/link";

import { getRegionConfigRoute, PLAY_LEARN_DEFAULT_MILESTONE_ID } from "@/constant/play-and-learn.constant";
import type { PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";

import RegionBanner from "../shared/region-banner";
import MilestoneNodeCard from "./milestone-node-card";

interface RegionCardProps {
  region: PlayLearnRegion;
}

const columnClasses: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

const RegionCard = ({ region }: RegionCardProps) => {
  return (
    <section className="rounded-3xl border border-[#EEF1EE] bg-white p-4 shadow-sm">
      <RegionBanner
        icon={region.icon}
        eyebrow={`Region ${region.order} · ${region.theme}`}
        title={region.title}
        trailing={`${region.milestones.length} Milestones`}
        action={
          <Link
            href={getRegionConfigRoute(region.id)}
            className="rounded-full border border-[#DDE3DD] bg-white px-3 py-1 text-[11px] font-bold text-[#202420] hover:bg-[#F4F7F4]"
          >
            Configure Region
          </Link>
        }
      />
      <div className={`mt-3 grid gap-3 ${columnClasses[region.milestones.length] ?? "md:grid-cols-3"}`}>
        {region.milestones.map((milestone) => (
          <MilestoneNodeCard
            key={milestone.id}
            milestone={milestone}
            highlighted={milestone.id === PLAY_LEARN_DEFAULT_MILESTONE_ID}
          />
        ))}
      </div>
    </section>
  );
};

export default RegionCard;
