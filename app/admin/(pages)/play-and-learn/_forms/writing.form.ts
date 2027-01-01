import {
  AudioLines,
  Brain,
  Ear,
  FilePenLine,
  FileText,
  Languages,
  ListChecks,
  MessageSquare,
  Puzzle,
  SearchCheck,
  Timer,
  UserRound,
  Zap,
} from "lucide-react";

import type { FormBadge, FormBlock, QuestionForm } from "@/types/play-and-learn/question-editor.type";

import { readText, splitWords } from "../_utils/question-text.util";

const DESCRIPTION =
  "Choose a Play & Learn writing format, configure passages or text analysis prompts, and publish to the learner trail.";

const TEXT_ONLY: FormBadge = { text: "Text Only", tone: "gray" };

const headline = (placeholder: string): FormBlock => ({
  kind: "text",
  name: "headline",
  label: "Task Headline",
  max: 160,
  placeholder,
});

export const WRITING_FORMS: QuestionForm[] = [
  {
    id: "quick-reply",
    label: "Quick Reply",
    icon: MessageSquare,
    description: DESCRIPTION,
    initial: {
      sender: "",
      avatar: "luca",
      headline: "",
      message: "",
      question: "",
      phrases: [],
      minWords: 15,
      maxWords: 35,
    },
    side: {
      title: "Passage Source & Media",
      icon: UserRound,
      blocks: [
        { kind: "text", name: "sender", label: "Source / Author", max: 80, placeholder: "e.g. Luca · Travel Note" },
        {
          kind: "select",
          name: "avatar",
          label: "Passage Illustration Preset",
          options: [
            { value: "luca", label: "Luca (Default Dialogue Card)" },
            { value: "marta", label: "Marta (Text Bubble)" },
            { value: "station", label: "Station Notice" },
          ],
        },
        {
          kind: "row",
          blocks: [
            { kind: "number", name: "minWords", label: "Min Reply Words", min: 1, max: 200 },
            { kind: "number", name: "maxWords", label: "Max Reply Words", min: 1, max: 300 },
          ],
        },
      ],
    },
    main: {
      title: "Quick Reply Configuration",
      badge: { text: "AI Checked" },
      subtitle: "Configure the Italian message, what the reply must say, and its key phrases. The AI checks with these.",
      blocks: [
        headline("e.g. Reply to Luca's message"),
        {
          kind: "textarea",
          name: "message",
          label: "Italian Reading Excerpt",
          max: 1000,
          placeholder: "e.g. Stasera facciamo una pizza alle otto? Dimmi se puoi venire e a che ora arrivi.",
        },
        {
          kind: "text",
          name: "question",
          label: "What the Reply Must Say (English)",
          max: 500,
          placeholder: "e.g. Say if you can come tonight, and at what time you arrive.",
        },
        {
          kind: "chips",
          name: "phrases",
          label: "Key Comprehension Phrases",
          addLabel: "Add Phrase",
          placeholder: "e.g. alle otto",
          max: 8,
          length: 120,
        },
      ],
    },
  },
  {
    id: "dictation",
    label: "Dictation",
    icon: Ear,
    description: DESCRIPTION,
    initial: { audioFileId: null, headline: "", narrator: "", sentence: "", gloss: "", distractors: [] },
    side: {
      title: "Dictation Audio",
      icon: AudioLines,
      badge: { text: "Required" },
      blocks: [{ kind: "audio", name: "audioFileId", label: "Drop Italian passage audio or browse" }],
    },
    main: {
      title: "Dictation Configuration",
      badge: { text: "Dictation" },
      subtitle: "Define the Italian passage, its English meaning, and the word tiles.",
      blocks: [
        {
          kind: "row",
          blocks: [
            headline("e.g. Write what you hear"),
            {
              kind: "text",
              name: "narrator",
              label: "Narrator / Source",
              max: 80,
              placeholder: "e.g. Luca · Travel Passage",
            },
          ],
        },
        {
          kind: "text",
          name: "sentence",
          label: "Target Italian Passage",
          max: 500,
          placeholder: "e.g. Un caffè e un cornetto, per favore.",
        },
        {
          kind: "text",
          name: "gloss",
          label: "English Comprehension Gloss (Show Hint Toggle)",
          max: 500,
          placeholder: "e.g. A coffee and a croissant, please.",
        },
        { kind: "words", of: "sentence", label: "Key Text Tokens (Auto-Tokenized)" },
        {
          kind: "chips",
          name: "distractors",
          label: "Distractor Words (Optional)",
          addLabel: "Add Distractor",
          placeholder: "e.g. tè",
          max: 10,
          length: 60,
          tone: "orange",
        },
      ],
    },
  },
  {
    id: "error-spotting",
    label: "Error Spotting",
    icon: SearchCheck,
    description: DESCRIPTION,
    initial: {
      focus: "",
      meaning: "",
      headline: "",
      sentence: "",
      wrongWordIndex: null,
      correction: "",
      choices: [],
    },
    /** The marked word keeps its mark while other words are typed. */
    sync: (previous, next) => {
      if (previous.sentence === next.sentence || typeof next.wrongWordIndex !== "number") return next;

      const index = next.wrongWordIndex;
      const before = splitWords(readText(previous, "sentence"));
      const after = splitWords(readText(next, "sentence"));

      if (before.length === after.length) return next;
      const moved = index + after.length - before.length;
      if (after[index] === before[index]) return next;
      return { ...next, wrongWordIndex: after[moved] === before[index] ? moved : null };
    },
    side: {
      title: "Text Analysis & Context",
      icon: ListChecks,
      badge: TEXT_ONLY,
      blocks: [
        {
          kind: "text",
          name: "focus",
          label: "Analysis Focus",
          max: 120,
          placeholder: "e.g. Agreement & Context Clue",
        },
        {
          kind: "textarea",
          name: "meaning",
          label: "Passage Meaning (English)",
          max: 300,
          rows: 2,
          placeholder: "e.g. Tonight we are eating a pizza at eight.",
        },
      ],
    },
    main: {
      title: "Error Spotting Configuration",
      badge: { text: "Error Spotting" },
      subtitle: "Write the sentence with its mistake, mark the wrong word, and set the correction and choice chips.",
      blocks: [
        headline("e.g. Scan the text and tap the mismatch"),
        {
          kind: "text",
          name: "sentence",
          label: "Italian Sentence with the Mistake",
          max: 500,
          placeholder: "e.g. Stasera mangiamo un pizza alle otto.",
        },
        { kind: "wordPick", name: "wrongWordIndex", of: "sentence", label: "Passage Tokens (Tap to Mark Target Token)" },
        {
          kind: "text",
          name: "correction",
          label: "Expected Match / Correction",
          max: 60,
          placeholder: "e.g. una",
        },
        {
          kind: "chips",
          name: "choices",
          label: "Analysis Choice Chips (Include the Correction)",
          addLabel: "Add Choice",
          placeholder: "e.g. una",
          max: 5,
          length: 60,
        },
      ],
    },
  },
  {
    id: "reconstruction",
    label: "Reconstruction",
    icon: Puzzle,
    description: DESCRIPTION,
    initial: { meaning: "", headline: "", sentence: "", distractors: [] },
    side: {
      title: "Passage & Metadata",
      icon: Languages,
      badge: TEXT_ONLY,
      blocks: [
        {
          kind: "textarea",
          name: "meaning",
          label: "English Comprehension Meaning",
          max: 300,
          rows: 2,
          placeholder: "e.g. Can we book a table for two at eight?",
        },
        {
          kind: "note",
          text: "No audio or image upload needed. Learners sequence shuffled reading segments to reconstruct the Italian passage.",
        },
      ],
    },
    main: {
      title: "Reconstruction Configuration",
      badge: { text: "Text Segments" },
      subtitle: "Define the target Italian reading passage, auto-generated segment tiles, and optional distractor tokens.",
      blocks: [
        headline("e.g. Order the Italian passage"),
        {
          kind: "textarea",
          name: "sentence",
          label: "Target Italian Passage",
          max: 500,
          rows: 2,
          placeholder: "e.g. Possiamo prenotare un tavolo per due alle otto?",
        },
        {
          kind: "words",
          of: "sentence",
          label: "Ordered Reading Segments Preview",
          hint: "Shuffled automatically on learner screen",
        },
        {
          kind: "chips",
          name: "distractors",
          label: "Distractor Segments (Optional)",
          addLabel: "Add Distractor",
          placeholder: "e.g. tre",
          max: 6,
          length: 60,
          tone: "orange",
        },
      ],
    },
  },
  {
    id: "rapid-recall",
    label: "Rapid Recall",
    icon: Zap,
    description: DESCRIPTION,
    initial: {
      seconds: 15,
      targetLength: "",
      headline: "",
      context: "",
      prompt: "",
      accepted: [],
      helpers: [],
    },
    side: {
      title: "Timer & Challenge Settings",
      icon: Timer,
      badge: TEXT_ONLY,
      blocks: [
        { kind: "number", name: "seconds", label: "Countdown (Sec)", min: 5, max: 120 },
        {
          kind: "text",
          name: "targetLength",
          label: "Target Length (Optional)",
          max: 40,
          placeholder: "e.g. 1–2 words",
        },
        {
          kind: "note",
          tone: "orange",
          text: "No audio or image upload needed. Learners race the countdown to write the matching Italian words.",
        },
      ],
    },
    main: {
      title: "Rapid Recall Configuration",
      badge: { text: "Timed Sprint", tone: "orange" },
      subtitle: "Configure the context label, the English text to translate, every accepted Italian answer, and helper chips.",
      blocks: [
        headline("e.g. Translate before time's up"),
        {
          kind: "text",
          name: "context",
          label: "Context Pill Label",
          max: 80,
          placeholder: "e.g. Train station notice",
        },
        {
          kind: "text",
          name: "prompt",
          label: "Word or Phrase to Translate (English)",
          max: 300,
          placeholder: "e.g. The platform",
        },
        {
          kind: "chips",
          name: "accepted",
          label: "Accepted Italian Answers",
          addLabel: "Add Answer",
          placeholder: "e.g. Il binario",
          max: 10,
          length: 200,
        },
        {
          kind: "chips",
          name: "helpers",
          label: "Quick-Tap Option Chips (Optional)",
          addLabel: "Add Chip",
          placeholder: "e.g. binario",
          max: 6,
          length: 60,
          tone: "gray",
        },
      ],
    },
  },
  {
    id: "fill-blank",
    label: "Fill-in-the-Blank",
    icon: FilePenLine,
    description: DESCRIPTION,
    initial: { headline: "", passage: "", meaning: "", distractors: [] },
    side: {
      title: "Cloze Metadata & Preview",
      icon: FileText,
      badge: TEXT_ONLY,
      blocks: [
        {
          kind: "textarea",
          name: "meaning",
          label: "Passage Context / English Summary (Optional)",
          max: 1000,
          placeholder: "e.g. Notice at Roma Termini: the high-speed train departs from platform four at eight thirty.",
        },
        {
          kind: "note",
          text: "No audio or image upload needed. Wrap target blanks in [brackets] to auto-populate the reading comprehension word bank.",
        },
      ],
    },
    main: {
      title: "Fill-in-the-Blank Configuration",
      badge: { text: "Cloze Bank" },
      subtitle: "Author the reading passage with bracketed blank tokens and manage the word choice bank.",
      blocks: [
        headline("e.g. Complete the station announcement"),
        {
          kind: "textarea",
          name: "passage",
          label: "Reading Passage with [Blank] Tokens",
          max: 1000,
          placeholder: "e.g. Il treno Frecciarossa [parte] dal [binario] quattro alle otto e mezza.",
        },
        {
          kind: "chips",
          name: "distractors",
          label: "Word Choice Bank (Correct + Distractors)",
          addLabel: "Add Word",
          placeholder: "Add distractor word...",
          max: 10,
          length: 60,
          tone: "gray",
          blanksOf: "passage",
        },
      ],
    },
  },
  {
    id: "free-recall",
    label: "Free Recall",
    icon: Brain,
    description: DESCRIPTION,
    initial: { maxWords: 25, starter: "", headline: "", prompt: "", criteria: [], sampleAnswer: "" },
    side: {
      title: "Passage & Rubric Settings",
      icon: ListChecks,
      badge: TEXT_ONLY,
      blocks: [
        {
          kind: "row",
          blocks: [
            { kind: "number", name: "maxWords", label: "Max Word Target", min: 5, max: 300 },
            {
              kind: "text",
              name: "starter",
              label: "Optional Starter Hint",
              max: 160,
              placeholder: "e.g. Il treno parte",
            },
          ],
        },
        {
          kind: "note",
          text: "No audio or image upload needed. The AI checks the learner's answer against the criteria pills and the sample answer.",
        },
      ],
    },
    main: {
      title: "Free Recall Configuration",
      badge: { text: "AI Checked" },
      subtitle: "Define the question prompt, key criteria pills, and a sample reference answer.",
      blocks: [
        headline("e.g. Analyze the short passage"),
        {
          kind: "textarea",
          name: "prompt",
          label: "Reading Passage & Question Prompt",
          max: 1000,
          rows: 4,
          placeholder:
            "e.g. Leggi l'avviso: “Il treno regionale per Firenze è in ritardo di 15 minuti.” Why is the train delayed?",
        },
        {
          kind: "chips",
          name: "criteria",
          label: "Key Comprehension Criteria Pills",
          addLabel: "Add Criterion",
          placeholder: "e.g. 15 min delay",
          max: 5,
          length: 120,
        },
        {
          kind: "textarea",
          name: "sampleAnswer",
          label: "Sample Reference Answer",
          max: 1000,
          rows: 2,
          placeholder: "e.g. Il treno è in ritardo di 15 minuti per lavori sulla linea.",
        },
      ],
    },
  },
];
