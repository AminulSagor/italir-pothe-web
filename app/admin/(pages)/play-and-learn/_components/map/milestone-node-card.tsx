import Link from "next/link";
import { ArrowRight, Check, Settings2 } from "lucide-react";

import { getMilestoneConfigRoute, getSkillHubRoute, PLAY_LEARN_SKILLS } from "@/constant/play-and-learn.constant";
import type { PlayLearnMilestone } from "@/types/play-and-learn/milestone-map.type";

import MapIcon from "../shared/map-icon";

interface MilestoneNodeCardProps {
  milestone: PlayLearnMilestone;
}

const MilestoneNodeCard = ({ milestone }: MilestoneNodeCardProps) => {
  return (
    <div className="group relative flex h-full flex-col rounded-[28px] border-2 border-[#D7DCD0] bg-[#F7F8F7] p-4 transition hover:border-[#1E4F00] hover:bg-[#EAFCE0]">
      <Link
        href={getMilestoneConfigRoute(milestone.id)}
        aria-label={`Configure ${milestone.title}`}
        title="Configure milestone"
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#D7DCD0] bg-white text-[#41493B] hover:text-[#1E4F00]"
      >
        <Settings2 className="h-4 w-4" />
      </Link>
      <div className="flex flex-1 flex-col items-center text-center">
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-b-[6px] border-[#1E4F00] bg-[#84FB42] text-[#1E4F00]">
          <MapIcon name={milestone.iconName} className="h-6 w-6" />
          {milestone.visibleToStudents && (
            <span className="absolute -right-1.5 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#2B6C00] text-white">
              <Check className="h-3 w-3" />
            </span>
          )}
        </span>
        <span className="mt-2 rounded-full border-2 border-b-4 border-[#2B6C00] bg-white px-3 py-0.5 text-[11px] font-bold text-[#1A1C1C]">
          {milestone.number} · {milestone.title}
        </span>
        <p className="mt-2 text-xs text-[#41493B]">{milestone.description}</p>
        {!milestone.visibleToStudents && (
          <p className="mt-2 text-[11px] font-bold text-[#6B3D00]">
            {milestone.status === "draft"
              ? "Draft · hidden from students"
              : milestone.publishedSkills < PLAY_LEARN_SKILLS.length
                ? `${milestone.publishedSkills} of ${PLAY_LEARN_SKILLS.length} skills published`
                : "Region is a draft"}
          </p>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#D7DCD0] pt-3 text-xs">
        <span className="font-bold text-[#1A1C1C]">{milestone.questionCount} items</span>
        <Link
          href={getSkillHubRoute(milestone.id)}
          className="inline-flex items-center gap-1 font-bold text-[#1E4F00] hover:underline"
        >
          Open Skill Hub
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default MilestoneNodeCard;
