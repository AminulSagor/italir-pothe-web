import Link from "next/link";
import { CirclePlus } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import PageHeader from "@/components/UI/headers/page-header";
import { getSkillEditorRoute } from "@/constant/cils-exam.constant";
import {
  questionBankItemsMock,
  skillSummariesMock,
} from "@/mock/cils-exam/question-bank.mock";

import QuestionBankItemsTable from "./_components/dashboard/question-bank-items-table";
import SkillSummaryCards from "./_components/dashboard/skill-summary-cards";

export default function CilsQuestionBankPage() {
  const total = skillSummariesMock.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="CILS Question Bank Dashboard"
        badge={<ToneBadge tone="lime">{total.toLocaleString("en-US")} Total Items</ToneBadge>}
        description="Search, upload, and organize CILS exam questions across Listening, Reading, Writing, and Speaking modules."
        actions={
          <Link
            href={getSkillEditorRoute("listening")}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
          >
            <CirclePlus className="h-4 w-4" />
            New Question
          </Link>
        }
      />
      <SkillSummaryCards summaries={skillSummariesMock} />
      <QuestionBankItemsTable items={questionBankItemsMock} />
    </div>
  );
}
