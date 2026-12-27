import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSkillBankRoute, PLAY_LEARN_SKILL_META } from "@/constant/play-and-learn.constant";
import type { SkillSummary } from "@/types/play-and-learn/question-bank.type";

interface SkillSummaryGridProps {
  milestoneId: string;
  summaries: SkillSummary[];
}

const SkillSummaryGrid = ({ milestoneId, summaries }: SkillSummaryGridProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaries.map((summary) => {
        const meta = PLAY_LEARN_SKILL_META[summary.skill];
        const Icon = meta.icon;

        return (
          <div key={summary.skill} className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${meta.iconClassName}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-[#202420]">{meta.label}</p>
                <p className="text-[11px] text-[#657069]">
                  {summary.activeTypes} {meta.typeUnit} active
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <p className="text-2xl font-bold text-[#202420]">
                {summary.questions}
                <span className="ml-1.5 text-xs font-normal text-[#657069]">questions</span>
              </p>
              <Link
                href={getSkillBankRoute(milestoneId, summary.skill)}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 text-xs font-bold text-[#202420] hover:bg-[#F4F7F4]"
              >
                Open
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SkillSummaryGrid;
