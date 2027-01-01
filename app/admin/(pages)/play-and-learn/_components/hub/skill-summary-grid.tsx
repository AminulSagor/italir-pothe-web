import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSkillBankRoute, PLAY_LEARN_SKILL_META, PLAY_LEARN_SKILLS } from "@/constant/play-and-learn.constant";
import type { SkillSummary } from "@/types/play-and-learn/question-bank.type";

interface SkillSummaryGridProps {
  milestoneId: string;
  summaries: SkillSummary[];
}

const SkillSummaryGrid = ({ milestoneId, summaries }: SkillSummaryGridProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {PLAY_LEARN_SKILLS.map((skill) => {
        const summary = summaries.find((item) => item.skill === skill);
        const { label, typeUnit, icon: Icon, iconClassName } = PLAY_LEARN_SKILL_META[skill];

        return (
          <div key={skill} className="rounded-3xl border border-[#D7DCD0] bg-white p-4">
            <div className="flex items-center gap-3 border-b border-[#D7DCD0] pb-3">
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${iconClassName}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-[#1A1C1C]">{label}</p>
                <p className="text-xs text-[#41493B]">
                  {summary?.typeCount ?? 0} {typeUnit} active
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="text-2xl font-bold text-[#1A1C1C]">
                {summary?.questionCount ?? 0}
                <span className="ml-1.5 text-xs font-normal text-[#41493B]">questions</span>
              </p>
              <Link
                href={getSkillBankRoute(milestoneId, skill)}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#C1C9B6] bg-[#F3F4F3] px-3.5 text-xs font-bold text-[#1A1C1C] hover:bg-[#EBECE9]"
              >
                Open
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SkillSummaryGrid;
