import type { QuestionContent } from "@/types/play-and-learn/question-bank.type";
import type { FormBlock, QuestionForm } from "@/types/play-and-learn/question-editor.type";

import { readList } from "./question-text.util";

const readBlocks = (blocks: FormBlock[]): FormBlock[] =>
  blocks.flatMap((block) => (block.kind === "row" ? readBlocks(block.blocks) : [block]));

const getBlocks = (form: QuestionForm): FormBlock[] => readBlocks([...(form.side?.blocks ?? []), ...form.main.blocks]);

export const toFormContent = (form: QuestionForm, saved: QuestionContent): QuestionContent => {
  const content = { ...form.initial, ...saved };

  return form.fromSaved ? form.fromSaved(content) : content;
};

export const toSavedContent = (form: QuestionForm, content: QuestionContent): QuestionContent => {
  const saved = form.toSaved ? form.toSaved(content) : { ...content };

  getBlocks(form).forEach((block) => {
    if (block.kind === "texts" && block.optional) {
      saved[block.name] = readList<string>(saved, block.name).filter((text) => text.trim());
    }
  });
  return saved;
};

const FIELD_LABELS: Record<string, string> = {
  audioFileId: "Audio file",
  imageFileId: "Image",
  correctIndex: "Correct answer",
  correctFeedback: "Correct feedback",
  incorrectFeedback: "Incorrect feedback",
  pairs: "Pair",
  sentences: "Sentence",
  scenes: "Scene",
  questions: "Question",
  words: "Word",
};

const ITEM_LABELS: Record<string, string> = {
  audioFileId: "audio",
  imageFileId: "image",
  text: "text",
  label: "Italian label",
  translation: "English translation",
  italian: "Italian",
  english: "English",
  question: "question",
  options: "option",
  correctIndex: "correct answer",
};

const getLabel = (form: QuestionForm, name: string): string | undefined => {
  const block = getBlocks(form).find((item) => "name" in item && item.name === name);

  if (block?.kind === "clips") return block.itemLabel;
  if (FIELD_LABELS[name]) return FIELD_LABELS[name];
  return block && "label" in block ? block.label.replace(" (Optional)", "") : undefined;
};

/** Turns "clips[2].audioFileId is required." into "Clip 2 audio is required." */
export const describeProblem = (form: QuestionForm, message: string): string => {
  const match = message.match(/^([a-zA-Z]+)(?:\[(\d+)\])?(?:\.([a-zA-Z]+))?(?:\[(\d+)\])? (.+)$/);
  const label = match && getLabel(form, match[1]);

  if (!match || !label) return message;
  const [, , position, item, itemPosition, problem] = match;

  return [label, position, item && (ITEM_LABELS[item] ?? item), itemPosition, problem].filter(Boolean).join(" ");
};
