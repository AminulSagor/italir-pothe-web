"use client";

import Link from "next/link";
import { CirclePlus } from "lucide-react";

import LoadState from "@/app/admin/(pages)/play-and-learn/_components/shared/load-state";
import { useRemoteData } from "@/app/admin/(pages)/play-and-learn/_hooks/use-remote-data";
import ToneBadge from "@/components/UI/badges/tone-badge";
import PageHeader from "@/components/UI/headers/page-header";
import { getNewSetRoute } from "@/constant/cils-exam.constant";
import { getQuestionSetStats } from "@/service/cils-exam/question-set.service";

import { countLabel, sumSkills } from "../../_utils/skill-bank.util";
import QuestionBankItemsTable from "./question-bank-items-table";
import SkillSummaryCards from "./skill-summary-cards";

const QuestionBankDashboard = () => {
  const { data: skills, error, reload } = useRemoteData(getQuestionSetStats);

  return (
    <div className="space-y-6">
      <PageHeader
        title="CILS Question Bank Dashboard"
        badge={skills && <ToneBadge tone="lime">{countLabel(sumSkills(skills, "sets"), "Total Item")}</ToneBadge>}
        description="Search, upload, and organize CILS exam questions across Listening, Reading, Writing, and Speaking modules."
        actions={
          <Link
            href={getNewSetRoute("listening", 1)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold !text-white hover:bg-[#244A0D]"
          >
            <CirclePlus className="h-4 w-4" />
            New Question
          </Link>
        }
      />
      {skills ? <SkillSummaryCards skills={skills} /> : <LoadState error={error} onRetry={reload} />}
      <QuestionBankItemsTable />
    </div>
  );
};

export default QuestionBankDashboard;
