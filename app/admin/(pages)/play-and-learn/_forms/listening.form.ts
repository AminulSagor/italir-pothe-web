import { AudioLines, CircleCheck, FilePenLine, Gauge, Image as ImageIcon, Keyboard, Link2, Rows3 } from "lucide-react";

import type { FormBlock, FormCard, QuestionForm } from "@/types/play-and-learn/question-editor.type";

import { LETTERS, plural, readList, readText, splitWords } from "../_utils/question-text.util";

const DESCRIPTION = "Choose a Play & Learn listening format, attach Italian audio, and configure the interactive prompt.";

const transcript: FormBlock = {
  kind: "textarea",
  name: "transcript",
  label: "Transcript (Optional)",
  max: 1500,
  placeholder: "What is said in the audio",
};

const audioTrack = (...blocks: FormBlock[]): FormCard => ({
  title: "Audio Track",
  icon: AudioLines,
  blocks: [{ kind: "audio", name: "audioFileId", label: "Drop Italian audio file or browse" }, ...blocks],
});

const emptyClips = (count: number) => Array.from({ length: count }, () => ({ audioFileId: null, text: "" }));

export const LISTENING_FORMS: QuestionForm[] = [
  {
    id: "transcription",
    label: "Transcription",
    icon: Keyboard,
    description: DESCRIPTION,
    initial: {
      audioFileId: null,
      instruction: "Type what you hear",
      transcript: "",
      accents: ["à", "è", "é", "ì", "ò", "ù"],
      ignorePunctuation: true,
    },
    side: audioTrack(),
    main: {
      title: "Transcription Configuration",
      badge: { text: "Dictation" },
      subtitle: "Define the exact Italian sentence learners must type after listening.",
      blocks: [
        { kind: "text", name: "instruction", label: "Prompt Instruction", max: 300 },
        {
          kind: "textarea",
          name: "transcript",
          label: "Expected Italian Transcript",
          max: 500,
          placeholder: "e.g. A che ora parte il treno per Roma?",
          hint: (content) => plural(splitWords(readText(content, "transcript")).length, "word"),
        },
        {
          kind: "chips",
          name: "accents",
          label: "Accent Helper Chips Shown to Learner",
          addLabel: "Add Accent",
          placeholder: "One letter, e.g. è",
          max: 12,
          length: 4,
          tone: "gray",
        },
        {
          kind: "toggle",
          name: "ignorePunctuation",
          label: "Ignore punctuation & case",
          description: "Accept answers missing trailing question marks or capitalization.",
        },
      ],
    },
  },
  {
    id: "multiple-choice",
    label: "Multiple Choice",
    icon: CircleCheck,
    description: DESCRIPTION,
    initial: { audioFileId: null, transcript: "", question: "", gloss: "", options: ["", "", "", ""], correctIndex: 0 },
    side: audioTrack(transcript),
    main: {
      title: "Multiple Choice Configuration",
      badge: { text: (content) => plural(readList(content, "options").length, "option") },
      subtitle: "Add the listening comprehension question and mark the correct answer row.",
      blocks: [
        {
          kind: "row",
          blocks: [
            {
              kind: "text",
              name: "question",
              label: "Question (Italian)",
              max: 300,
              placeholder: "e.g. Cosa ordina Marco per colazione?",
            },
            {
              kind: "text",
              name: "gloss",
              label: "English Gloss (Optional)",
              max: 300,
              placeholder: "e.g. What does Marco order for breakfast?",
            },
          ],
        },
        { kind: "choices", name: "options", label: "Answer Option Rows", min: 2, max: 6 },
      ],
    },
  },
  {
    id: "sentence-match",
    label: "Sentence Match",
    icon: Rows3,
    description: DESCRIPTION,
    initial: { clips: emptyClips(3) },
    main: {
      title: "Sentence Match Clips",
      badge: { text: "3 Clips" },
      subtitle: "Drop one Italian audio clip into each of the three zones and pair it with its matching sentence.",
      blocks: [
        {
          kind: "clips",
          name: "clips",
          itemLabel: "Clip",
          captionLabel: "Matching Sentence",
          placeholder: "e.g. Vorrei prenotare un tavolo per due.",
          max: 300,
        },
      ],
    },
  },
  {
    id: "matching-pairs",
    label: "Matching Pairs",
    icon: Link2,
    description: DESCRIPTION,
    initial: { clips: emptyClips(4) },
    main: {
      title: "Matching Pairs Board",
      badge: { text: "4 Pairs" },
      subtitle: "Drop an Italian audio clip into each of the four zones and pair it with its matching Italian phrase.",
      blocks: [
        {
          kind: "clips",
          name: "clips",
          itemLabel: "Pair",
          captionLabel: "Italian Phrase",
          placeholder: "Enter Italian phrase...",
          max: 120,
        },
      ],
    },
  },
  {
    id: "speed-control",
    label: "Speed Control",
    icon: Gauge,
    description: DESCRIPTION,
    initial: {
      audioFileId: null,
      transcript: "",
      defaultSpeed: 0.5,
      question: "",
      helper: "Switch between 0.5x and 1.0x to catch every word.",
      options: ["", "", ""],
      correctIndex: 0,
    },
    joined: {
      title: "Speed Control Dialogue",
      subtitle:
        "Drop your Italian dialogue audio on the left and configure the comprehension prompt and answers on the right.",
      badges: [
        { text: (content) => `Default: ${content.defaultSpeed === 1 ? "1.0x · Normal" : "0.5x · Slow"}` },
        { text: (content) => `Correct: ${LETTERS[Number(content.correctIndex)]}` },
      ],
    },
    side: {
      title: "Audio Card",
      blocks: [
        { kind: "audio", name: "audioFileId", label: "Drop Italian dialogue audio or browse" },
        {
          kind: "speed",
          name: "defaultSpeed",
          label: "Default Playback Speed",
          options: [
            { value: 0.5, label: "0.5x · Slow" },
            { value: 1, label: "1.0x · Normal" },
          ],
        },
        { ...transcript, label: "Dialogue Transcript (Optional)" },
      ],
    },
    main: {
      title: "Question Configuration",
      badge: { text: "Prompt & Guidance", tone: "gray" },
      blocks: [
        {
          kind: "text",
          name: "question",
          label: "Comprehension Question (Italian)",
          max: 300,
          placeholder: "e.g. Dove va Marco dopo pranzo?",
        },
        { kind: "text", name: "helper", label: "Student Helper Subtitle (Optional)", max: 300 },
        {
          kind: "choices",
          name: "options",
          label: "Answer Option Cards",
          hint: "Select the correct answer card",
          min: 3,
          max: 3,
        },
      ],
    },
  },
  {
    id: "sound-image",
    label: "Sound-Image",
    icon: ImageIcon,
    description: DESCRIPTION,
    initial: {
      audioFileId: null,
      scenes: Array.from({ length: 4 }, () => ({ imageFileId: null, label: "", translation: "" })),
      correctIndex: 0,
    },
    side: audioTrack(),
    main: {
      title: "Sound-Image Scene Grid",
      badge: { text: "4 Drop Zones" },
      subtitle:
        "Upload an image for each of the four scenes, add its Italian label and English translation, and mark the correct match.",
      blocks: [{ kind: "scenes", name: "scenes" }],
    },
  },
  {
    id: "fill-blanks",
    label: "Fill-in-the-Blanks",
    icon: FilePenLine,
    description: DESCRIPTION,
    initial: { audioFileId: null, transcript: "", sentence: "", gloss: "", distractors: [] },
    side: audioTrack(transcript),
    main: {
      title: "Fill-in-the-Blanks & Word Bank",
      badge: { text: "Word Bank" },
      subtitle: "Wrap the missing word in brackets and manage the interactive word-bank tile grid.",
      blocks: [
        {
          kind: "text",
          name: "sentence",
          label: "Sentence with [Blank] Token",
          max: 500,
          placeholder: "e.g. Vorrei un [caffè] macchiato, per favore.",
        },
        {
          kind: "text",
          name: "gloss",
          label: "English Meaning (Optional)",
          max: 500,
          placeholder: "e.g. I would like a macchiato, please.",
        },
        {
          kind: "chips",
          name: "distractors",
          label: "Interactive Word-Bank Tile Grid",
          addLabel: "Add Tile",
          placeholder: "Add wrong word...",
          max: 7,
          length: 60,
          tone: "gray",
          blanksOf: "sentence",
        },
      ],
    },
  },
];
