import type { PlayLearnSkill } from "@/types/play-and-learn/question-bank.type";
import type { QuestionForm } from "@/types/play-and-learn/question-editor.type";

import { LISTENING_FORMS } from "./listening.form";
import { READING_FORMS } from "./reading.form";
import { SPEAKING_FORMS } from "./speaking.form";
import { WRITING_FORMS } from "./writing.form";

/** Forms of the 28 question types. Ids and field names match the backend. */
export const QUESTION_FORMS: Record<PlayLearnSkill, QuestionForm[]> = {
  listening: LISTENING_FORMS,
  reading: READING_FORMS,
  writing: WRITING_FORMS,
  speaking: SPEAKING_FORMS,
};

export const findQuestionForm = (skill: PlayLearnSkill, id: string | null): QuestionForm =>
  QUESTION_FORMS[skill].find((form) => form.id === id) ?? QUESTION_FORMS[skill][0];
