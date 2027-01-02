import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type {
  SaveMarksPayload,
  SubmissionDetails,
  SubmissionModule,
  SubmissionPart,
} from "@/types/cils-exam/submission.type";

export const MAX_PART_SCORE = 6;
export const MAX_MODULE_SCORE = 12;
export const MARK_STEP = 0.5;

/** Marks of the admin by part, such as {"writing2": "4.5"}. They are text while the admin types. */
export type MarkInputs = Record<string, string | undefined>;

export const getPartKey = (skill: CilsSkill, { part }: SubmissionPart): string => `${skill}${part}`;

export const formatMark = (mark: number): string => String(Math.round(mark * 10) / 10);

export const readMark = (input: string): number | null => {
  const mark = Number(input);
  const isValid = input.trim() !== "" && mark >= 0 && mark <= MAX_PART_SCORE && Number.isInteger(mark / MARK_STEP);

  return isValid ? mark : null;
};

export const readSavedMarks = (modules: SubmissionModule[]): MarkInputs =>
  Object.fromEntries(
    modules.flatMap(({ skill, parts }) =>
      parts
        .filter((part) => part.savedMark !== null)
        .map((part) => [getPartKey(skill, part), String(part.savedMark)]),
    ),
  );

/** The mark that counts. Null when it is missing or wrong. */
export const getMark = (skill: CilsSkill, part: SubmissionPart, inputs: MarkInputs): number | null => {
  const input = inputs[getPartKey(skill, part)];

  return input === undefined ? part.aiScore : readMark(input);
};

/** Rounded once, after adding the two parts, and .5 goes up. The backend does the same. */
export const getModuleScore = ({ skill, parts }: SubmissionModule, inputs: MarkInputs): number | null => {
  const marks = parts.map((part) => getMark(skill, part, inputs));

  if (marks.some((mark) => mark === null)) return null;
  const sum = marks.reduce<number>((total, mark) => total + (mark ?? 0), 0);
  return Math.round(Math.round(sum * 1000) / 1000);
};

/** What the admin sees on the page, before it is saved. */
export const getOutcome = ({ modules, passMarks }: SubmissionDetails, inputs: MarkInputs) => {
  const scores = modules.map((module) => ({ skill: module.skill, score: getModuleScore(module, inputs) }));
  const total = scores.reduce((sum, { score }) => sum + (score ?? 0), 0);

  return {
    total,
    isComplete: scores.every(({ score }) => score !== null),
    failedSkills: scores
      .filter(({ score }) => score !== null && score < passMarks.module)
      .map(({ skill }) => skill),
  };
};

/** The marks to save, or null when one of them is wrong. */
export const toMarks = (modules: SubmissionModule[], inputs: MarkInputs): SaveMarksPayload["marks"] | null => {
  const marks: SaveMarksPayload["marks"] = [];

  for (const { skill, parts } of modules) {
    for (const part of parts) {
      const input = inputs[getPartKey(skill, part)];
      if (input === undefined) continue;
      const score = readMark(input);
      if (score === null) return null;
      marks.push({ skill, part: part.part, score });
    }
  }
  return marks;
};

/** True when a mark is not the one that was saved or published. */
export const differsFrom = (
  field: "savedMark" | "publishedMark",
  modules: SubmissionModule[],
  inputs: MarkInputs,
): boolean =>
  modules.some(({ skill, parts }) =>
    parts.some((part) => getMark(skill, part, inputs) !== (part[field] ?? part.aiScore)),
  );
