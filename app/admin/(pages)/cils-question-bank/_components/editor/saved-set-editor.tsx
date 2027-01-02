"use client";

import { useCallback } from "react";

import LoadState from "@/app/admin/(pages)/play-and-learn/_components/shared/load-state";
import { useRemoteData } from "@/app/admin/(pages)/play-and-learn/_hooks/use-remote-data";
import { getQuestionSet } from "@/service/cils-exam/question-set.service";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";

import SetEditor from "./set-editor";

interface SavedSetEditorProps {
  skill: CilsSkill;
  id: string;
}

const SavedSetEditor = ({ skill, id }: SavedSetEditorProps) => {
  const fetchSet = useCallback(() => getQuestionSet(id), [id]);
  const { data, error, reload } = useRemoteData(fetchSet);

  if (!data) return <LoadState error={error} onRetry={reload} />;
  if (data.skill !== skill) return <LoadState error="This question is in another module." onRetry={reload} />;

  return <SetEditor skill={skill} part={data.part} saved={data} />;
};

export default SavedSetEditor;
