import { BookOpenText, FilePenLine, Languages, Link2, Rows4, Target, Timer, Zap } from "lucide-react";

import type { QuestionForm } from "@/types/play-and-learn/question-editor.type";

import { LETTERS, plural, readBlanks, readList, readText, splitWords } from "../_utils/question-text.util";
import { readSavedSynonyms, syncSynonymWords, toSavedSynonyms } from "../_utils/synonym-words.util";

const formatTimer = (seconds: unknown): string => {
  const value = Number(seconds) || 0;

  return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
};

export const READING_FORMS: QuestionForm[] = [
  {
    id: "reading-runner",
    label: "Reading Runner",
    icon: BookOpenText,
    description: "Configure the Italian reading passage, optional English gloss toggle, and comprehension question.",
    initial: { passage: "", gloss: "", showGloss: true, question: "", options: ["", "", ""], correctIndex: 0 },
    side: {
      title: "Passage Display",
      icon: BookOpenText,
      badge: { text: (content) => plural(splitWords(readText(content, "passage")).length, "word") },
      blocks: [
        {
          kind: "textarea",
          name: "passage",
          label: "Italian Reading Passage",
          max: 2000,
          rows: 5,
          placeholder: "e.g. Prima di salire sul treno regionale per Firenze, ricorda di convalidare il biglietto...",
        },
        {
          kind: "textarea",
          name: "gloss",
          label: "English Gloss (Toggleable Hint)",
          max: 2000,
          placeholder: "e.g. Before boarding the regional train to Florence, remember to validate your ticket...",
        },
        {
          kind: "toggle",
          name: "showGloss",
          label: "Allow Learner Gloss Toggle",
          description: "Shows an English translation button directly below the passage card.",
        },
      ],
    },
    main: {
      title: "Comprehension Question & Options",
      badge: { text: "3 Options" },
      subtitle: "Write the comprehension prompt and select the single correct answer from three choices.",
      blocks: [
        {
          kind: "text",
          name: "question",
          label: "Main Question Title",
          max: 300,
          placeholder: "e.g. Che cosa devi fare prima di salire sul treno regionale?",
        },
        {
          kind: "choices",
          name: "options",
          label: "Multiple-Choice Options",
          hint: "Select correct answer",
          min: 3,
          max: 3,
        },
      ],
    },
  },
  {
    id: "phrase-matching",
    label: "Phrase Matching",
    icon: Link2,
    description: "Pair 4 Italian idioms or travel phrases with their English meanings for the 2-column matching grid.",
    initial: {
      instruction: "Match each Italian phrase with its English meaning",
      shuffle: true,
      pairs: Array.from({ length: 4 }, () => ({ italian: "", english: "" })),
    },
    side: {
      title: "Prompt & Import",
      icon: Languages,
      badge: { text: "Text Pairs", tone: "gray" },
      blocks: [
        { kind: "text", name: "instruction", label: "Learner Instruction", max: 300 },
        {
          kind: "toggle",
          name: "shuffle",
          label: "Shuffle Right Column on Load",
          description: "Randomizes English translations each time the learner opens the card.",
        },
      ],
    },
    main: {
      title: "Idiom & Phrase Pairs",
      badge: { text: "4 Pairs" },
      subtitle: "Enter 4 Italian fragments on the left and their matching English translations on the right.",
      blocks: [{ kind: "pairs", name: "pairs" }],
    },
  },
  {
    id: "timed-synonyms",
    label: "Timed Synonyms",
    icon: Timer,
    description:
      "Highlight target words in the passage using brackets and configure the countdown timer and 4 synonym options.",
    initial: { seconds: 18, passage: "", showExpiredSummary: true, words: [] },
    sync: syncSynonymWords,
    fromSaved: readSavedSynonyms,
    toSaved: toSavedSynonyms,
    side: {
      title: "Passage & Timer",
      icon: Timer,
      badge: { text: (content) => formatTimer(content.seconds), tone: "orange" },
      blocks: [
        { kind: "number", name: "seconds", label: "Countdown (Seconds)", min: 5, max: 300 },
        {
          kind: "textarea",
          name: "passage",
          label: "Passage with [Highlighted] Tokens",
          max: 1000,
          rows: 4,
          placeholder: "e.g. Di [solito] prendo un treno [veloce] per arrivare in ufficio.",
          hint: (content) => plural(readBlanks(readText(content, "passage")).length, "highlight"),
        },
        {
          kind: "toggle",
          name: "showExpiredSummary",
          label: "Show Time-Expired Summary",
          description: "Displays missed synonym pairs when the countdown reaches 00:00.",
        },
      ],
    },
    main: {
      title: "Target Word & Synonym Options",
      badge: { text: "4 Choices" },
      subtitle: "Select a highlighted passage pill to configure its 4 synonym choices.",
      blocks: [{ kind: "synonyms", name: "words", of: "passage" }],
    },
  },
  {
    id: "sentence-jumble",
    label: "Sentence Jumble",
    icon: Rows4,
    description: "Define the ordered sequence of Italian sentences learners must drag and reorder into a coherent story.",
    initial: {
      scenario: "",
      instruction: "Drag the sentences into the correct chronological order.",
      shuffle: true,
      sentences: ["", "", "", ""],
    },
    side: {
      title: "Story Context",
      icon: Rows4,
      blocks: [
        {
          kind: "text",
          name: "scenario",
          label: "Scenario Title",
          max: 160,
          placeholder: "e.g. Buying a Train Ticket at Roma Termini",
        },
        { kind: "text", name: "instruction", label: "Learner Instruction", max: 300 },
        {
          kind: "toggle",
          name: "shuffle",
          label: "Auto-Shuffle Sequence on Load",
          description: "Ensures learners never see the solved order initially.",
        },
      ],
    },
    main: {
      title: "Correct Story Sequence",
      badge: { text: (content) => plural(readList(content, "sentences").length, "sentence") },
      subtitle: "Enter the Italian sentences in their exact target narrative order.",
      blocks: [{ kind: "sequence", name: "sentences", min: 3, max: 8 }],
    },
  },
  {
    id: "reading-hotspot",
    label: "Reading Hotspot",
    icon: Target,
    description:
      "Set the target clue prompt and split the passage into 4 clickable Zone A–D segments, marking the exact evidence zone.",
    initial: { clue: "", story: "", segments: ["", "", "", ""], correctIndex: 0 },
    side: {
      title: "Target Clue Prompt",
      icon: Target,
      badge: { text: "4 Zones", tone: "gray" },
      blocks: [
        {
          kind: "text",
          name: "clue",
          label: "Clue Question",
          max: 300,
          placeholder: "e.g. Tap where Luca says when he arrives",
        },
        {
          kind: "textarea",
          name: "story",
          label: "Story or Note Content",
          max: 2000,
          rows: 7,
          placeholder: "e.g. Ciao Marta! Sono appena salito sul Frecciarossa a Milano...",
        },
      ],
    },
    main: {
      title: "Clickable Passage Zones (A–D)",
      badge: { text: (content) => `Zone ${LETTERS[Number(content.correctIndex)]} Target` },
      subtitle: "Select the radio button next to the passage zone that answers the learner's clue.",
      blocks: [{ kind: "choices", name: "segments", label: "Passage Zones", min: 4, max: 4, correctLabel: "Target" }],
    },
  },
  {
    id: "cloze-deletion",
    label: "Cloze Deletion",
    icon: FilePenLine,
    description:
      "Wrap missing words in [brackets] inside the reading passage and manage the interactive word-bank chips.",
    initial: { instruction: "Tap a word from the bank to fill each blank", passage: "", distractors: [] },
    side: {
      title: "Cloze Passage",
      icon: FilePenLine,
      badge: { text: (content) => plural(readBlanks(readText(content, "passage")).length, "slot") },
      blocks: [
        { kind: "text", name: "instruction", label: "Learner Instruction", max: 300 },
        {
          kind: "textarea",
          name: "passage",
          label: "Passage with [Bracketed] Slots",
          max: 2000,
          rows: 5,
          placeholder: "e.g. Prima di salire sul [treno], devo timbrare il [biglietto].",
          hint: (content) => plural(readBlanks(readText(content, "passage")).length, "blank"),
        },
      ],
    },
    main: {
      title: "Word Bank & Distractor Chips",
      badge: {
        text: (content) =>
          plural(
            readBlanks(readText(content, "passage")).length + readList(content, "distractors").length,
            "chip",
          ),
      },
      subtitle: "Correct slot answers are highlighted in green; add extra distractor chips below.",
      blocks: [
        {
          kind: "chips",
          name: "distractors",
          label: "Correct Answers & Distractor Chips",
          addLabel: "Add Chip",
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
    id: "speed-ticker",
    label: "Speed Ticker",
    icon: Zap,
    description: "Configure the timed speed reading passage and its follow-up comprehension questions.",
    initial: {
      seconds: 15,
      passage: "",
      autoAdvance: true,
      questions: Array.from({ length: 2 }, () => ({ question: "", options: ["", "", ""], correctIndex: 0 })),
    },
    side: {
      title: "Timed Passage",
      icon: Zap,
      badge: { text: (content) => formatTimer(content.seconds), tone: "orange" },
      blocks: [
        { kind: "number", name: "seconds", label: "Reading Timer (Sec)", min: 5, max: 300 },
        {
          kind: "textarea",
          name: "passage",
          label: "Passage (Use **bold** for key phrases)",
          max: 2000,
          rows: 5,
          placeholder: "e.g. Il treno Frecciarossa 9510 parte da **Milano Centrale** alle 08:20.",
        },
        {
          kind: "toggle",
          name: "autoAdvance",
          label: "Auto-Advance to Questions",
          description: "Moves to Question 1 of 2 immediately when the timer ends.",
        },
      ],
    },
    main: {
      title: "Follow-Up Comprehension Questions",
      badge: { text: "2 Questions" },
      subtitle: "Configure the multi-question recall screen shown after the timed passage closes.",
      blocks: [{ kind: "questions", name: "questions" }],
    },
  },
];
