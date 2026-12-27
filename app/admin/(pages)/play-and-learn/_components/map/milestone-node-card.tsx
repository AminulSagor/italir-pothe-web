import Link from "next/link";
import { ArrowRight, Check, Lock } from "lucide-react";

import { getMilestoneConfigRoute, getSkillHubRoute } from "@/constant/play-and-learn.constant";
import type { PlayLearnMilestone } from "@/types/play-and-learn/milestone-map.type";

interface MilestoneNodeCardProps {
  milestone: PlayLearnMilestone;
  highlighted?: boolean;
}

const MilestoneNodeCard = ({ milestone, highlighted = false }: MilestoneNodeCardProps) => {
  const Icon = milestone.icon;

  if (!milestone.configured) {
    return (
      <div className="flex h-full flex-col rounded-2xl border-2 border-dashed border-[#D5DBD6] bg-white p-4">
        <div className="flex flex-1 flex-col items-center text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE3DD] bg-[#F7F9F6] text-[#9AA39C]">
            <Lock className="h-4 w-4" />
          </span>
          <span className="mt-2 rounded-full border border-[#DDE3DD] bg-[#F7F9F6] px-2.5 py-0.5 text-[10px] font-semibold text-[#657069]">
            {milestone.sequence} · Unconfigured
          </span>
          <p className="mt-2 text-xs text-[#657069]">{milestone.description}</p>
        </div>
        <div className="mt-4 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#657069]">Awaiting setup</span>
          <Link
            href={getMilestoneConfigRoute(milestone.id)}
            className="inline-flex items-center gap-1 font-bold text-[#2E5A12] hover:underline"
          >
            Configure Milestone
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border p-4 ${
        highlighted ? "border-2 border-[#2E5A12] bg-[#EEFBE3]" : "border-[#E4E9E4] bg-[#F7F9F6]"
      }`}
    >
      <div className="flex flex-1 flex-col items-center text-center">
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#2E5A12] bg-[#B5F27A] text-[#1F3D0C]">
          <Icon className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#2E5A12] text-white">
            <Check className="h-2.5 w-2.5" />
          </span>
        </span>
        <span className="mt-2 rounded-full border-2 border-[#2E5A12] bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#202420]">
          {milestone.sequence} · {milestone.title}
        </span>
        <p className="mt-2 text-xs text-[#657069]">{milestone.description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between text-[11px]">
        <span className="font-bold text-[#202420]">{milestone.items} items</span>
        <Link
          href={getSkillHubRoute(milestone.id)}
          className="inline-flex items-center gap-1 font-bold text-[#2E5A12] hover:underline"
        >
          Open Skill Hub
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
};

export default MilestoneNodeCard;
