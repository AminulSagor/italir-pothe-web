import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";

import { getEditQuestionRoute } from "@/constant/play-and-learn.constant";
import type { QuestionRow } from "@/types/play-and-learn/question-bank.type";

interface ManageLinkProps {
  milestoneId: string;
  question: QuestionRow;
}

const ManageLink = ({ milestoneId, question }: ManageLinkProps) => {
  return (
    <Link
      href={getEditQuestionRoute(milestoneId, question.skill, question.id)}
      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#C1C9B6] bg-[#F3F4F3] px-3 text-xs font-bold text-[#1A1C1C] hover:bg-[#EBECE9]"
    >
      <SlidersHorizontal className="h-3.5 w-3.5" />
      Manage
    </Link>
  );
};

export default ManageLink;
