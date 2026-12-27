import { LISTENING_TYPES } from "@/mock/play-and-learn/editors/listening-types.mock";
import { READING_TYPES } from "@/mock/play-and-learn/editors/reading-types.mock";
import { SPEAKING_TYPES } from "@/mock/play-and-learn/editors/speaking-types.mock";
import { WRITING_TYPES } from "@/mock/play-and-learn/editors/writing-types.mock";
import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";
import type { QuestionTypeConfig } from "@/types/play-and-learn/question-editor.type";

const TYPES_BY_SKILL: Record<PlayLearnSkill, QuestionTypeConfig[]> = {
  listening: LISTENING_TYPES,
  reading: READING_TYPES,
  writing: WRITING_TYPES,
  speaking: SPEAKING_TYPES,
};

export const getQuestionTypes = (skill: PlayLearnSkill): QuestionTypeConfig[] => TYPES_BY_SKILL[skill];

export const resolveQuestionType = (skill: PlayLearnSkill, typeId: string | null): QuestionTypeConfig => {
  const types = TYPES_BY_SKILL[skill];
  return types.find((type) => type.id === typeId) ?? types[0];
};
