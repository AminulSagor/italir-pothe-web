import type { ServiceClientError } from "@/service/base/service_client";

export const toLetter = (index: number): string => String.fromCharCode(65 + index);

const FIELD_LABELS: Record<string, string> = {
  audioFileId: "Audio",
  passageTitle: "Passage title",
  passage: "Italian passage",
  taskTitle: "Task title",
  instructions: "Candidate instructions",
  minWords: "Minimum word count",
  maxWords: "Maximum word count",
  gradingCriteria: "Grading criteria",
  speakingSeconds: "Speaking time limit",
  prepSeconds: "Prep time",
};

const LIST_LABELS: Record<string, string> = {
  questions: "Question",
  distractors: "Distractor",
  continuations: "Continuation",
  texts: "Text",
  images: "Image",
  messages: "Message",
  roles: "Role",
  topics: "Option",
};

const LETTERED_LISTS = ["continuations", "roles"];

const ITEM_LABELS: Record<string, string> = {
  start: "start time",
  end: "end time",
  question: "text",
  options: "option",
  correctIndex: "correct answer",
  key: "continuation key",
  imageFileId: "picture",
  modelAnswer: "model answer",
  gradingCriteria: "grading criteria",
  scenarioTitle: "scenario title",
  roleTitle: "title",
  title: "title",
  prompt: "prompt",
};

/** Turns "roles[2].prompt is required." into "Role B prompt is required." */
export const describeSetProblem = (message: string): string => {
  const match = message.match(/^([a-zA-Z]+)(?:\[(\d+)\])?(?:\.([a-zA-Z]+))?(?:\[(\d+)\])? (.+)$/);

  if (!match) return message;
  const [, name, position, item, itemPosition, problem] = match;
  const listLabel = LIST_LABELS[name];

  if (!listLabel) return FIELD_LABELS[name] ? `${FIELD_LABELS[name]} ${problem}` : message;
  if (!position) {
    const least = problem.match(/^needs at least (\d+) items/)?.[1];
    const noun = listLabel.toLowerCase();

    return least ? `Add at least ${least} ${noun}${least === "1" ? "" : "s"}.` : `${listLabel}s ${problem}`;
  }

  return [
    listLabel,
    LETTERED_LISTS.includes(name) ? toLetter(Number(position) - 1) : position,
    item && (ITEM_LABELS[item] ?? item),
    itemPosition && toLetter(Number(itemPosition) - 1),
    problem,
  ]
    .filter(Boolean)
    .join(" ");
};

export const readProblems = (error: unknown): string[] => {
  const message = (error as ServiceClientError).response?.data.message;

  if (Array.isArray(message)) return message;
  return [error instanceof Error ? error.message : "The question could not be saved."];
};
