import {
  AudioLines,
  CircleCheck,
  Gauge,
  Headphones,
  Image as ImageIcon,
  Link2,
  ListChecks,
  Rows3,
  TextCursorInput,
  Type,
} from "lucide-react";

import type { EditorCard, QuestionTypeConfig } from "@/types/play-and-learn/question-editor.type";

const audioTrack: EditorCard = {
  title: "Audio Track",
  icon: AudioLines,
  blocks: [{ kind: "audio", label: "Drop Italian audio file or browse", fileName: "TRENO_ROMA_A2.MP3", meta: "0:12 · 128 kbps" }],
};

export const LISTENING_TYPES: QuestionTypeConfig[] = [
  {
    id: "transcription",
    label: "Transcription",
    icon: Type,
    skill: "listening",
    primary: audioTrack,
    config: {
      title: "Transcription Configuration",
      icon: Type,
      badge: "Exact match",
      subtitle: "Define the exact Italian sentence learners must type after listening.",
      blocks: [
        { kind: "text", label: "Prompt Instruction", value: "Type what you hear" },
        { kind: "textarea", label: "Expected Italian Transcript", value: "A che ora parte il treno per Firenze?", hint: "Case-insensitive" },
        {
          kind: "chips",
          label: "Accent Helper Chips Shown to Learner",
          chips: ["à", "è", "é", "ì", "ò", "ù"].map((text, index) => ({ id: `acc-${index}`, text })),
          addLabel: "Add accent",
        },
        { kind: "toggle", label: "Ignore punctuation & case", description: "Accept answers missing trailing punctuation or capitalisation.", value: true },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Perfetto! Hai trascritto la frase parola per parola.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Riascolta con attenzione l'orario e la destinazione.",
    },
  },
  {
    id: "multiple-choice",
    label: "Multiple Choice",
    icon: CircleCheck,
    skill: "listening",
    primary: audioTrack,
    config: {
      title: "Multiple Choice Configuration",
      icon: ListChecks,
      badge: "4 Options",
      subtitle: "Add the listening comprehension question and mark the correct answer row.",
      blocks: [
        {
          kind: "row",
          blocks: [
            { kind: "text", label: "Question (Italian)", value: "Cosa ordina Marco per colazione?" },
            { kind: "text", label: "English Gloss", value: "What does Marco order for breakfast?" },
          ],
        },
        {
          kind: "choices",
          label: "Answer Option Rows",
          letters: true,
          correctId: "a",
          choices: [
            { id: "a", text: "Un cappuccino caldo e un cornetto alla crema" },
            { id: "b", text: "Un espresso doppio e un panino al prosciutto" },
            { id: "c", text: "Un tè freddo al limone e una pizzetta" },
            { id: "d", text: "Un succo d'arancia e due biscotti" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Esatto! Hai colto l'informazione chiave nel dialogo.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Non proprio! Riascolta la frase e presta attenzione ai dettagli.",
    },
  },
  {
    id: "sentence-match",
    label: "Sentence Match",
    icon: Rows3,
    skill: "listening",
    config: {
      title: "Sentence Match Clips",
      icon: Rows3,
      badge: "3 Clips",
      subtitle: "Drop one Italian audio clip into each of the three zones and pair it with its matching sentence.",
      blocks: [
        {
          kind: "slots",
          media: "audio",
          columns: 3,
          slots: [
            { id: "c1", title: "Clip 1 · Loaded", zone: "Audio Zone 1", fileName: "TAVOLO_PER_DUE_A2.MP3", captionLabel: "Matching Sentence", caption: "Vorrei prenotare un tavolo per due." },
            { id: "c2", title: "Clip 2", zone: "Audio Zone 2", captionLabel: "Matching Sentence", caption: "A che ora parte il treno per Roma?" },
            { id: "c3", title: "Clip 3", zone: "Audio Zone 3", captionLabel: "Matching Sentence", caption: "Mi scusi, quanto costa questo libro?" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Bravissimo! Ogni clip audio corrisponde alla frase italiana esatta.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Quasi! Riascolta le tre clip e confronta l'inizio di ciascuna frase.",
    },
  },
  {
    id: "matching-pairs",
    label: "Matching Pairs",
    icon: Link2,
    skill: "listening",
    config: {
      title: "Matching Pairs Board",
      icon: Link2,
      badge: "4 Pairs",
      subtitle: "Drop an Italian audio clip into each of the four zones and pair it with its matching Italian phrase.",
      blocks: [
        {
          kind: "slots",
          media: "audio",
          columns: 2,
          slots: [
            { id: "p1", title: "Pair 1 · Loaded", zone: "Audio Zone 1", fileName: "BUONGIORNO_A2.MP3", captionLabel: "Italian Phrase", caption: "Buongiorno!" },
            { id: "p2", title: "Pair 2", zone: "Audio Zone 2", captionLabel: "Italian Phrase", caption: "" },
            { id: "p3", title: "Pair 3", zone: "Audio Zone 3", captionLabel: "Italian Phrase", caption: "" },
            { id: "p4", title: "Pair 4", zone: "Audio Zone 4", captionLabel: "Italian Phrase", caption: "" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Ottimo orecchio! Hai collegato tutte e quattro le tracce audio alle frasi corrette.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Quasi! Riascolta le coppie non corrispondenti e presta attenzione alle parole chiave.",
    },
  },
  {
    id: "speed-control",
    label: "Speed Control",
    icon: Gauge,
    skill: "listening",
    primary: {
      title: "Speed Control Dialogue",
      icon: Gauge,
      badge: "Default 0.5x slow",
      subtitle: "Drop your Italian audio on the left and configure the comprehension prompt.",
      blocks: [
        { kind: "audio", label: "Audio Card · MP3, WAV, or M4A up to 15 MB", fileName: "marco_biblioteca_a2.mp3", meta: "0:18 · Loaded" },
        { kind: "select", label: "Playback Speeds", value: "0.5x · Slow pace", options: ["0.5x · Slow pace", "0.75x · Relaxed", "1.0x · Normal"] },
        { kind: "textarea", label: "Dialogue Transcript", value: "Dopo pranzo vado subito in biblioteca a studiare per l'esame di domani." },
      ],
    },
    config: {
      title: "Question Configuration",
      icon: Headphones,
      badge: "Correct: B",
      subtitle: "Prompt & guidance shown with the slowed dialogue.",
      blocks: [
        { kind: "text", label: "Comprehension Question (Italian)", value: "Dove va Marco dopo pranzo?" },
        { kind: "text", label: "Student Helper Subtitle", value: "Switch between 0.5x and 1.0x to catch every word." },
        {
          kind: "choices",
          label: "Answer Option Cards",
          hint: "Select the correct answer card",
          letters: true,
          correctId: "b",
          choices: [
            { id: "a", text: "Al supermercato" },
            { id: "b", text: "In biblioteca" },
            { id: "c", text: "Alla stazione" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Esatto! Hai colto il dettaglio del dialogo anche a velocità normale.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Prova a riascoltare il dialogo a 0.5x per cogliere ogni parola.",
    },
  },
  {
    id: "sound-image",
    label: "Sound-Image",
    icon: ImageIcon,
    skill: "listening",
    primary: audioTrack,
    config: {
      title: "Sound-Image Scenes",
      icon: ImageIcon,
      badge: "4 Drop Zones",
      subtitle: "Upload one scene image per zone and label it so learners can match it to the audio.",
      blocks: [
        {
          kind: "slots",
          media: "image",
          columns: 2,
          slots: [
            { id: "i1", title: "Scene 1", zone: "Correct", captionLabel: "Label", caption: "Stazione", secondaryLabel: "Translation", secondary: "Train station" },
            { id: "i2", title: "Scene 2", zone: "Distractor", captionLabel: "Label", caption: "Edicola", secondaryLabel: "Translation", secondary: "Newsstand" },
            { id: "i3", title: "Scene 3", zone: "Distractor", captionLabel: "Label", caption: "Chiesa", secondaryLabel: "Translation", secondary: "Church" },
            { id: "i4", title: "Scene 4", zone: "Distractor", captionLabel: "Label", caption: "Libreria", secondaryLabel: "Translation", secondary: "Bookshop" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Perfetto! Hai abbinato il suono alla scena corretta.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Riascolta l'annuncio e osserva i dettagli della scena.",
    },
  },
  {
    id: "fill-blanks",
    label: "Fill-in-the-Blanks",
    icon: TextCursorInput,
    skill: "listening",
    primary: audioTrack,
    config: {
      title: "Fill-in-the-Blanks & Word Bank",
      icon: TextCursorInput,
      badge: "Word Bank",
      subtitle: "Wrap the missing word in brackets and manage the interactive word-bank tile grid.",
      blocks: [
        { kind: "text", label: "Sentence with [Blank] Token", value: "Vorrei un [caffè] macchiato, per favore." },
        {
          kind: "chips",
          label: "Interactive Word-Bank Tile Grid",
          addLabel: "Add tile",
          chips: [
            { id: "w1", text: "caffè", highlighted: true },
            { id: "w2", text: "latte" },
            { id: "w3", text: "succo" },
            { id: "w4", text: "tè" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Perfetto! Hai riconosciuto \"caffè\" all'ascolto e completato la frase correttamente.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Non proprio! Riascolta l'audio e nota quale bevanda viene richiesta \"macchiato\".",
    },
  },
];
