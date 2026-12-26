import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CILS_SKILL_META, getSkillBankRoute } from "@/constant/cils-exam.constant";
import type { SkillSummary } from "@/types/cils-exam/question-bank.type";

interface SkillSummaryCardsProps {
  summaries: SkillSummary[];
}

const SkillSummaryCards = ({ summaries }: SkillSummaryCardsProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaries.map((summary, index) => {
        const meta = CILS_SKILL_META[summary.skill];
        const Icon = meta.icon;

        return (
          <div
            key={summary.skill}
            className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-full ${meta.iconClassName}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-[#202420]">{meta.label}</p>
                <p className="text-xs text-[#657069]">{summary.total} total questions</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end border-t border-[#EEF1EE] pt-3">
              <Link
                href={getSkillBankRoute(summary.skill)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition ${
                  index === 0
                    ? "bg-[#2E5A12] text-white hover:bg-[#244A0D]"
                    : "border border-[#DDE3DD] text-[#202420] hover:bg-[#F4F7F4]"
                }`}
              >
                Open Bank
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SkillSummaryCards;
