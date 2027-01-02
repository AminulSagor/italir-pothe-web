import { checkQuestionSets } from "@/service/cils-exam/question-set.service";
import type { CilsPart, ListeningQuestion } from "@/types/cils-exam/question-set.type";

import { OPTION_COUNTS } from "../_forms/new-content";
import { normalizeClock } from "./clock.util";
import type { CsvRow } from "./import-file.util";
import { describeSetProblem, toLetter } from "./set-problem.util";

const OPTION_COLUMNS = ["Option A", "Option B", "Option C"];

export const CUE_COLUMNS = ["Question", "Start", "End", ...OPTION_COLUMNS, "Correct"];
export const REQUIRED_CUE_COLUMNS = CUE_COLUMNS.filter((name) => name !== "Option C");
export const MAX_CUE_ROWS = 20;

export const CUE_SAMPLES: Record<CilsPart, string[][]> = {
  1: [
    CUE_COLUMNS,
    ["Dove decide di fare colazione Laura?", "00:10", "00:46", "A casa con sua sorella", "Al bar vicino alla fermata", "Alla mensa", "B"],
    ["Che cosa deve comprare Marco in farmacia?", "00:52", "01:28", "Uno sciroppo per la tosse", "Delle vitamine", "Un termometro", "A"],
  ],
  2: [
    REQUIRED_CUE_COLUMNS,
    ["Annuncio alla stazione: il treno per Napoli", "00:08", "00:36", "Parte dal binario 14", "È cancellato", "A"],
    ["Comunicazione al supermercato", "00:42", "01:13", "Offerta sui surgelati", "Sconto sul pane fresco", "B"],
  ],
};

export interface CueRow {
  line: number;
  question: ListeningQuestion;
  problems: string[];
}

/** Only dialogues have a third option. */
export const guessPart = (rows: CsvRow[]): CilsPart => (rows.some(({ cells }) => cells["Option C"]) ? 1 : 2);

const readQuestion = (cells: CsvRow["cells"], part: CilsPart): ListeningQuestion => {
  const options = OPTION_COLUMNS.map((name) => cells[name]);
  // An extra third option stays, so that it is reported.
  const optionCount = options[2] ? 3 : OPTION_COUNTS[part];
  const correct = [0, 1, 2].find((index) => toLetter(index) === cells.Correct.toUpperCase());

  return {
    start: normalizeClock(cells.Start),
    end: normalizeClock(cells.End),
    question: cells.Question,
    options: options.slice(0, optionCount),
    correctIndex: correct ?? null,
  };
};

/** Each row is checked as a set with one question, to know which row has which problem. */
export const checkCueRows = async (rows: CsvRow[], part: CilsPart): Promise<CueRow[]> => {
  const questions = rows.map(({ cells }) => readQuestion(cells, part));
  const checks = await checkQuestionSets(
    "listening",
    questions.map((question) => ({ part, title: "Row", content: { audioFileId: null, questions: [question] } })),
  );

  return rows.map(({ line }, index) => ({
    line,
    question: questions[index],
    problems: checks[index].problems.map((problem) => describeSetProblem(problem).replace(/^Question 1:? /, "")),
  }));
};
