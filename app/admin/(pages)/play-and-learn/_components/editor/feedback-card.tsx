"use client";

import { CircleAlert, CircleCheck } from "lucide-react";

import { INPUT_CLASSES } from "./blocks/field-styles";
import EditorCard from "./editor-card";

export interface FeedbackValues {
  correctFeedback: string;
  incorrectFeedback: string;
}

interface FeedbackCardProps {
  values: FeedbackValues;
  oral: boolean;
  onChange: (patch: Partial<FeedbackValues>) => void;
}

const FeedbackCard = ({ values, oral, onChange }: FeedbackCardProps) => {
  return (
    <EditorCard
      title="Feedback Messages"
      badges={[{ text: oral ? "Oral Feedback" : "Learner Feedback", tone: "gray" }]}
      subtitle={
        oral
          ? "Customize the feedback shown after the learner's spoken response is evaluated."
          : "Customize the learner feedback shown immediately after submitting an answer."
      }
    >
      <label className="block space-y-1.5">
        <span className="flex items-center gap-1.5 text-xs font-bold text-[#1A1C1C]">
          <CircleCheck className="h-4 w-4 text-[#1E4F00]" />
          {oral ? "Validated Speech Feedback" : "Correct Answer Feedback"}
        </span>
        <textarea
          rows={2}
          maxLength={500}
          value={values.correctFeedback}
          placeholder="e.g. Exactly! You caught the key information."
          onChange={(event) => onChange({ correctFeedback: event.target.value })}
          className={`${INPUT_CLASSES} resize-y py-2.5`}
        />
      </label>
      <label className="block space-y-1.5">
        <span className="flex items-center gap-1.5 text-xs font-bold text-[#1A1C1C]">
          <CircleAlert className="h-4 w-4 text-[#B42318]" />
          {oral ? "Retry / Coaching Feedback" : "Incorrect Answer Feedback"}
        </span>
        <textarea
          rows={2}
          maxLength={500}
          value={values.incorrectFeedback}
          placeholder="e.g. Not quite. Look again at the departure time."
          onChange={(event) => onChange({ incorrectFeedback: event.target.value })}
          className={`${INPUT_CLASSES} resize-y py-2.5`}
        />
      </label>
    </EditorCard>
  );
};

export default FeedbackCard;
