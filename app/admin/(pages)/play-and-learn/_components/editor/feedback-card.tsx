"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, MessageSquareText } from "lucide-react";

import type { QuestionTypeConfig } from "@/types/play-and-learn/question-editor.type";

import EditorCard from "./editor-card";

interface FeedbackCardProps {
  feedback: QuestionTypeConfig["feedback"];
  oral: boolean;
}

const FeedbackCard = ({ feedback, oral }: FeedbackCardProps) => {
  const [correct, setCorrect] = useState(feedback.correct);
  const [incorrect, setIncorrect] = useState(feedback.incorrect);

  return (
    <EditorCard
      title="Feedback Messages"
      icon={MessageSquareText}
      badge={oral ? "Oral Feedback" : "Learner Feedback"}
      badgeTone="gray"
      subtitle={
        oral
          ? "Customize the feedback sheet shown after the learner's spoken response is evaluated."
          : "Customize the learner feedback shown immediately after submitting an answer."
      }
    >
      <label className="block space-y-1.5">
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#202420]">
          <CircleCheck className="h-3.5 w-3.5 text-[#2E5A12]" />
          {feedback.correctLabel}
        </span>
        <textarea
          rows={2}
          value={correct}
          onChange={(event) => setCorrect(event.target.value)}
          className="w-full resize-y rounded-xl border border-[#DDE3DD] bg-[#FAFBFA] px-3 py-2 text-xs text-[#202420] outline-none focus:border-[#2E5A12]"
        />
      </label>
      <label className="block space-y-1.5">
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#202420]">
          <CircleAlert className="h-3.5 w-3.5 text-[#B42318]" />
          {feedback.incorrectLabel}
        </span>
        <textarea
          rows={2}
          value={incorrect}
          onChange={(event) => setIncorrect(event.target.value)}
          className="w-full resize-y rounded-xl border border-[#DDE3DD] bg-[#FAFBFA] px-3 py-2 text-xs text-[#202420] outline-none focus:border-[#2E5A12]"
        />
      </label>
    </EditorCard>
  );
};

export default FeedbackCard;
