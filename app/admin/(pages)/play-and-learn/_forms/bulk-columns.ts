import type { PlayLearnSkill, QuestionContent } from "@/types/play-and-learn/question-bank.type";

import { LETTERS, readBlanks, readList, readText, splitWords } from "../_utils/question-text.util";

interface ReadContext {
  /** Fields read so far, in column order. */
  parsed: QuestionContent;
  report: (problem: string) => void;
}

interface BulkColumn {
  name: string;
  field: string;
  read: (cell: string, context: ReadContext) => unknown;
  /** An empty cell leaves the default of the form, unless this says otherwise. */
  clearWhenEmpty?: boolean;
}

interface BulkFormat {
  columns: BulkColumn[];
  /** Joins columns that fill one field together. */
  build?: (context: ReadContext) => QuestionContent;
}

const splitCell = (cell: string): string[] => cell.split("|").map((item) => item.trim());

/** Forms with a fixed number of boxes need exactly that many items. */
const fit = <T,>(items: T[], min: number, max: number, empty: () => T, name: string, context: ReadContext): T[] => {
  if (items.length > max) {
    context.report(`${name} has ${items.length} values. Only the first ${max} are used.`);
    return items.slice(0, max);
  }
  return [...items, ...Array.from({ length: Math.max(0, min - items.length) }, empty)];
};

const findAnswer = (options: string[], cell: string, name: string, { report }: ReadContext): number | null => {
  const wanted = cell.trim().toLowerCase();
  const sameText = options.findIndex((option) => option.toLowerCase() === wanted);
  const letter = wanted.length === 1 ? LETTERS.toLowerCase().indexOf(wanted) : -1;
  const position = sameText >= 0 ? sameText : letter >= 0 ? letter : Number(wanted) - 1;

  if (Number.isInteger(position) && options[position]) return position;
  report(`${name} “${cell}” is not one of the options.`);
  return null;
};

const text = (name: string, field: string): BulkColumn => ({ name, field, read: (cell) => cell });

const number = (name: string, field: string): BulkColumn => ({
  name,
  field,
  read: (cell, { report }) => {
    const value = Number(cell.replace(",", ".").replace(/\s*[x%]$/i, ""));

    if (Number.isFinite(value)) return value;
    report(`${name} “${cell}” is not a number.`);
    return undefined;
  },
});

const YES = ["yes", "true", "1"];
const NO = ["no", "false", "0"];

const flag = (name: string, field: string): BulkColumn => ({
  name,
  field,
  read: (cell, { report }) => {
    const value = cell.toLowerCase();

    if (YES.includes(value) || NO.includes(value)) return YES.includes(value);
    report(`${name} must be Yes or No.`);
    return undefined;
  },
});

const list = (name: string, field: string, min: number, max: number): BulkColumn => ({
  name,
  field,
  read: (cell, context) => fit(splitCell(cell).filter(Boolean), min, max, () => "", name, context),
});

/** "ciao = hello | grazie = thank you" */
const pairs = (
  name: string,
  field: string,
  size: number,
  [first, second]: [string, string],
  extra: QuestionContent = {},
): BulkColumn => ({
  name,
  field,
  read: (cell, context) => {
    const items = splitCell(cell)
      .filter(Boolean)
      .map((item) => {
        const [left, ...right] = item.split("=");

        if (!right.length) context.report(`${name}: write “${item}” as Italian = English.`);
        return { ...extra, [first]: left.trim(), [second]: right.join("=").trim() };
      });

    return fit<QuestionContent>(items, size, size, () => ({ ...extra, [first]: "", [second]: "" }), name, context);
  },
});

const clips = (count: number): BulkColumn => ({
  name: "Clip Texts",
  field: "clips",
  read: (cell, context) => {
    const items = splitCell(cell).filter(Boolean);

    return fit(items, count, count, () => "", "Clip Texts", context).map((item) => ({ audioFileId: null, text: item }));
  },
});

const answer = (readOptions: (parsed: QuestionContent) => string[]): BulkColumn => ({
  name: "Correct Answer",
  field: "correctIndex",
  clearWhenEmpty: true,
  read: (cell, context) => findAnswer(readOptions(context.parsed), cell, "Correct Answer", context),
});

const optionAnswer = answer((parsed) => readList<string>(parsed, "options"));

const bareWord = (word: string) => word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

/** The wrong word itself, or its place in the sentence when it is there twice. */
const wrongWord: BulkColumn = {
  name: "Wrong Word",
  field: "wrongWordIndex",
  clearWhenEmpty: true,
  read: (cell, { parsed, report }) => {
    const words = splitWords(readText(parsed, "sentence")).map(bareWord);
    const matches = words.flatMap((word, index) => (word === bareWord(cell) ? [index] : []));
    const position = Number(cell) - 1;

    if (matches.length === 1) return matches[0];
    if (!matches.length && Number.isInteger(position) && words[position]) return position;
    report(
      matches.length
        ? `Wrong Word “${cell}” is in the sentence more than once. Write its place, such as ${matches[0] + 1}.`
        : `Wrong Word “${cell}” is not in the sentence.`,
    );
    return null;
  },
};

/** "a / b / c | d / e / f" and "1 | 3": options of several questions. */
const optionGroups: BulkColumn[] = [
  {
    name: "Options",
    field: "optionGroups",
    read: (cell) => splitCell(cell).map((group) => group.split(/\s+\/\s+/).map((option) => option.trim())),
  },
  { name: "Correct Answer", field: "answers", read: splitCell },
];

const buildGroups = (context: ReadContext, count: number, size: number) => {
  const groups = readList<string[]>(context.parsed, "optionGroups");
  const answers = readList<string>(context.parsed, "answers");

  if (groups.length && groups.length !== count) {
    context.report(`Options has ${groups.length} groups, but ${count} are needed.`);
  }
  return Array.from({ length: count }, (_, index) => {
    const options = fit(groups[index] ?? [], size, size, () => "", "Options", context);

    return {
      options,
      correctIndex: answers[index] ? findAnswer(options, answers[index], "Correct Answer", context) : null,
    };
  });
};

const withoutGroups = (parsed: QuestionContent): QuestionContent => {
  const content = { ...parsed };

  delete content.optionGroups;
  delete content.answers;
  return content;
};

const instruction = text("Instruction", "instruction");
const transcript = text("Transcript", "transcript");
const headline = text("Headline", "headline");
const micHint = text("Mic Hint", "micHint");
const aiHint = text("AI Grading Hint", "aiHint");
const wrongWords = (min: number, max: number) => list("Wrong Words", "distractors", min, max);

/** Which columns each format reads. Files are added on the preview page. */
export const BULK_FORMATS: Record<PlayLearnSkill, Record<string, BulkFormat>> = {
  listening: {
    transcription: {
      columns: [
        instruction,
        transcript,
        list("Accent Letters", "accents", 0, 12),
        flag("Ignore Punctuation", "ignorePunctuation"),
      ],
    },
    "multiple-choice": {
      columns: [transcript, text("Question", "question"), text("Translation", "gloss"), list("Options", "options", 2, 6), optionAnswer],
    },
    "sentence-match": { columns: [clips(3)] },
    "matching-pairs": { columns: [clips(4)] },
    "speed-control": {
      columns: [
        transcript,
        number("Default Speed", "defaultSpeed"),
        text("Question", "question"),
        text("Helper Text", "helper"),
        list("Options", "options", 3, 3),
        optionAnswer,
      ],
    },
    "sound-image": {
      columns: [
        pairs("Scenes", "scenes", 4, ["label", "translation"], { imageFileId: null }),
        answer((parsed) => readList<{ label: string }>(parsed, "scenes").map((scene) => scene.label)),
      ],
    },
    "fill-blanks": {
      columns: [transcript, text("Sentence", "sentence"), text("Translation", "gloss"), wrongWords(0, 7)],
    },
  },
  reading: {
    "reading-runner": {
      columns: [
        text("Passage", "passage"),
        text("Translation", "gloss"),
        flag("Show Translation", "showGloss"),
        text("Question", "question"),
        list("Options", "options", 3, 3),
        optionAnswer,
      ],
    },
    "phrase-matching": {
      columns: [instruction, pairs("Pairs", "pairs", 4, ["italian", "english"]), flag("Shuffle", "shuffle")],
    },
    "timed-synonyms": {
      columns: [
        number("Seconds", "seconds"),
        text("Passage", "passage"),
        ...optionGroups,
        flag("Show Summary", "showExpiredSummary"),
      ],
      build: (context) => ({
        ...withoutGroups(context.parsed),
        words: buildGroups(context, readBlanks(readText(context.parsed, "passage")).length, 4),
      }),
    },
    "sentence-jumble": {
      columns: [
        text("Title", "scenario"),
        instruction,
        list("Sentences in Order", "sentences", 3, 8),
        flag("Shuffle", "shuffle"),
      ],
    },
    "reading-hotspot": {
      columns: [
        text("Question", "clue"),
        text("Passage", "story"),
        list("Options", "segments", 4, 4),
        answer((parsed) => readList<string>(parsed, "segments")),
      ],
    },
    "cloze-deletion": { columns: [instruction, text("Passage", "passage"), wrongWords(0, 10)] },
    "speed-ticker": {
      columns: [
        number("Seconds", "seconds"),
        text("Passage", "passage"),
        list("Question", "questionTexts", 2, 2),
        ...optionGroups,
        flag("Auto Advance", "autoAdvance"),
      ],
      build: (context) => {
        const { questionTexts, ...content } = withoutGroups(context.parsed);
        const texts = (questionTexts as string[] | undefined) ?? ["", ""];

        return {
          ...content,
          questions: buildGroups(context, texts.length, 3).map((group, index) => ({ question: texts[index], ...group })),
        };
      },
    },
  },
  writing: {
    "quick-reply": {
      columns: [
        headline,
        text("Source", "sender"),
        text("Message", "message"),
        text("Reply Must Say", "question"),
        list("Key Phrases", "phrases", 0, 8),
        number("Min Words", "minWords"),
        number("Max Words", "maxWords"),
      ],
    },
    dictation: {
      columns: [
        headline,
        text("Source", "narrator"),
        text("Sentence", "sentence"),
        text("Translation", "gloss"),
        wrongWords(0, 10),
      ],
    },
    "error-spotting": {
      columns: [
        headline,
        text("Focus", "focus"),
        text("Sentence", "sentence"),
        text("Translation", "meaning"),
        wrongWord,
        text("Correction", "correction"),
        list("Options", "choices", 0, 5),
      ],
    },
    reconstruction: {
      columns: [headline, text("Sentence", "sentence"), text("Translation", "meaning"), wrongWords(0, 6)],
    },
    "rapid-recall": {
      columns: [
        headline,
        text("Context", "context"),
        text("Prompt", "prompt"),
        list("Accepted Answers", "accepted", 0, 10),
        list("Helper Words", "helpers", 0, 6),
        text("Target Length", "targetLength"),
        number("Seconds", "seconds"),
      ],
    },
    "fill-blank": {
      columns: [headline, text("Passage", "passage"), text("Translation", "meaning"), wrongWords(0, 10)],
    },
    "free-recall": {
      columns: [
        headline,
        text("Prompt", "prompt"),
        list("Criteria", "criteria", 0, 5),
        text("Sample Answer", "sampleAnswer"),
        text("Starter Hint", "starter"),
        number("Max Words", "maxWords"),
      ],
    },
  },
  speaking: {
    roleplay: {
      columns: [
        headline,
        text("Scenario", "scenario"),
        text("Cue", "cue"),
        text("Model Answer", "reference"),
        list("Key Expressions", "keyExpressions", 0, 8),
        number("Minimum Match", "minimumMatch"),
        micHint,
      ],
    },
    shadowing: {
      columns: [
        instruction,
        text("Italian Text", "phrase"),
        text("Translation", "translation"),
        number("Default Speed", "defaultSpeed"),
        flag("Show Speed Toggle", "showSpeedToggle"),
      ],
    },
    storytelling: {
      columns: [
        headline,
        instruction,
        text("Image Description", "altText"),
        list("Cue Words", "cues", 3, 3),
        aiHint,
      ],
    },
    "sentence-building": {
      columns: [
        headline,
        pairs("Target Words", "words", 3, ["italian", "english"]),
        text("Example", "example"),
        flag("Show Example", "showExample"),
        aiHint,
      ],
    },
    "fluency-run": {
      columns: [
        text("Topic", "topic"),
        list("Checkpoints", "checkpoints", 3, 3),
        text("Mic Label", "micLabel"),
        micHint,
        text("Helper Text", "helper"),
        aiHint,
      ],
    },
    "low-pressure-roleplay": {
      columns: [
        text("Speaker", "partner"),
        text("Avatar Letter", "avatar"),
        text("Italian Text", "line"),
        text("Cue", "cue"),
        aiHint,
      ],
    },
    "situational-qa": {
      columns: [
        text("Speaker", "speaker"),
        text("Italian Text", "question"),
        text("Translation", "translation"),
        list("Answer Ideas", "ideas", 2, 2),
        micHint,
        aiHint,
      ],
    },
  },
};
