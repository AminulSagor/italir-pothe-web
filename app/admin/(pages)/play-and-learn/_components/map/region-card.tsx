import { getNewMilestoneRoute, getRegionConfigRoute } from "@/constant/play-and-learn.constant";
import type { PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";

import { getReservedNumbers } from "../../_utils/milestone-lookup.util";
import PlayBadge from "../shared/play-badge";
import { PillLink } from "../shared/pill-button";
import RegionBanner from "../shared/region-banner";
import MilestoneNodeCard from "./milestone-node-card";
import ReservedSlotCard from "./reserved-slot-card";

interface RegionCardProps {
  region: PlayLearnRegion;
}

const RegionCard = ({ region }: RegionCardProps) => {
  return (
    <section className="rounded-[28px] border border-[#D7DCD0] bg-white p-4 shadow-sm md:p-6">
      <RegionBanner
        iconName={region.iconName}
        eyebrow={`Region ${region.position} · ${region.category}`}
        title={region.title}
        trailing={`${region.capacity} Milestones`}
        action={
          <>
            {region.status === "draft" && <PlayBadge tone="gray">Draft</PlayBadge>}
            <PillLink tone="light" size="sm" href={getRegionConfigRoute(region.id)}>
              Configure Region
            </PillLink>
          </>
        }
      />
      <div className={`mt-4 grid gap-4 ${region.capacity === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {region.milestones.map((milestone) => (
          <MilestoneNodeCard key={milestone.id} milestone={milestone} />
        ))}
        {getReservedNumbers(region).map((number) => (
          <ReservedSlotCard key={number} number={number} href={getNewMilestoneRoute(region.id)} />
        ))}
      </div>
    </section>
  );
};

export default RegionCard;
