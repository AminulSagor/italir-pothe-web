"use client";

import { useCallback } from "react";

import { getQuestion } from "@/service/play-and-learn/play-and-learn.service";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";

import { loadMilestonePlace } from "../../_hooks/use-milestone-place";
import { useRemoteData } from "../../_hooks/use-remote-data";
import LoadState from "../shared/load-state";
import QuestionEditor from "./question-editor";

interface QuestionEditorViewProps {
  milestoneId: string;
  skill: PlayLearnSkill;
  /** Left out for a new question. */
  questionId?: string;
  /** Format to open first for a new question. */
  typeId?: string;
}

const QuestionEditorView = ({ milestoneId, skill, questionId, typeId }: QuestionEditorViewProps) => {
  const { data, error, reload } = useRemoteData(
    useCallback(async () => {
      const [place, question] = await Promise.all([
        loadMilestonePlace(milestoneId),
        questionId ? getQuestion(questionId) : undefined,
      ]);

      if (question && (question.milestoneId !== milestoneId || question.skill !== skill)) {
        throw new Error("This question was not found.");
      }
      return { place, question };
    }, [milestoneId, skill, questionId]),
  );

  if (!data) return <LoadState error={error} onRetry={reload} />;

  return <QuestionEditor place={data.place} skill={skill} question={data.question} initialTypeId={typeId} />;
};

export default QuestionEditorView;
