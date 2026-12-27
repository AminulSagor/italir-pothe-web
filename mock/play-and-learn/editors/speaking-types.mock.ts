import {
  BookHeart,
  Blocks,
  Drama,
  Mic,
  MessagesSquare,
  Repeat,
  Smile,
  Wind,
} from "lucide-react";

import type { EditorCard, QuestionTypeConfig } from "@/types/play-and-learn/question-editor.type";

const speechValidation = (reference: string, expressions: string[], hint: string): EditorCard => ({
  title: "Speech Validation & Mic Stage",
  icon: Mic,
  badge: "Voice Input",
  subtitle: "Define the target Italian phrases and speech match threshold used to validate the learner's speech.",
  blocks: [
    { kind: "text", label: "Reference Model Response", value: reference },
    {
      kind: "chips",
      label: "Required Key Expressions",
      addLabel: "Add Expression",
      chips: expressions.map((text, index) => ({ id: `x${index}`, text, highlighted: true })),
    },
    { kind: "select", label: "Minimum Speech Match", value: "85% · Conversational", options: ["70% · Beginner", "85% · Conversational", "95% · Precise"] },
    { kind: "text", label: "Mic Stage Hint Text", value: hint },
  ],
});

const oralFeedback = (correct: string, incorrect: string) => ({
  correctLabel: "Validated Speech Feedback",
  correct,
  incorrectLabel: "Retry / Coaching Feedback",
  incorrect,
});

export const SPEAKING_TYPES: QuestionTypeConfig[] = [
  {
    id: "roleplay",
    label: "Roleplay",
    icon: Drama,
    skill: "speaking",
    primary: {
      title: "Roleplay Prompt Card",
      icon: Drama,
      badge: "Mobile Card",
      blocks: [
        { kind: "text", label: "Prompt Headline", value: "Ask for the bill politely" },
        { kind: "textarea", label: "Scenario Description", value: "You've finished your espresso at a café in Florence. Ask the barista for the bill and say thank you." },
        { kind: "text", label: "Italian Cue Phrase", value: "\"Mi scusi, posso avere il conto?\"" },
        { kind: "audio", label: "Cue Pronunciation Audio (Optional)", fileName: "cue_conto_florence.mp3", meta: "0:03 · Click to replace" },
      ],
    },
    config: speechValidation("Mi scusi, posso avere il conto? Grazie mille!", ["mi scusi", "il conto", "grazie"], "Speak naturally · Tap stop when finished"),
    feedback: oralFeedback(
      "Polite phrasing and clear pronunciation — ready to finish the lesson!",
      "Try including \"Mi scusi\" and \"posso avere il conto\" clearly when speaking.",
    ),
  },
  {
    id: "shadowing",
    label: "Shadowing",
    icon: Repeat,
    skill: "speaking",
    primary: {
      title: "Shadowing Track",
      icon: Repeat,
      badge: "Native Model",
      blocks: [
        { kind: "audio", label: "Native Speaker Audio", fileName: "annuncio_binario_7.mp3", meta: "0:06 · 1.0x" },
        { kind: "textarea", label: "Line to Shadow", value: "Il treno regionale per Firenze è in partenza dal binario sette." },
        { kind: "select", label: "Shadow Delay", value: "0.5 seconds", options: ["Simultaneous", "0.5 seconds", "1 second"] },
      ],
    },
    config: speechValidation("Il treno regionale per Firenze è in partenza dal binario sette.", ["treno regionale", "binario sette"], "Repeat right after the speaker"),
    feedback: oralFeedback("Ottimo ritmo! La tua intonazione segue il modello.", "Ascolta di nuovo e prova a mantenere lo stesso ritmo."),
  },
  {
    id: "storytelling",
    label: "Storytelling",
    icon: BookHeart,
    skill: "speaking",
    primary: {
      title: "Story Picture Prompt",
      icon: BookHeart,
      badge: "3 Frames",
      blocks: [
        { kind: "text", label: "Story Title", value: "Un viaggio in treno" },
        {
          kind: "sequence",
          label: "Picture Frames (in order)",
          addLabel: "Add Frame",
          items: [
            { id: "f1", text: "Marco arriva in stazione in ritardo." },
            { id: "f2", text: "Compra il biglietto alla macchinetta." },
            { id: "f3", text: "Sale sul treno appena in tempo." },
          ],
        },
      ],
    },
    config: speechValidation("Marco arriva in stazione, compra il biglietto e sale sul treno appena in tempo.", ["stazione", "biglietto", "treno"], "Tell the story in 3–4 sentences"),
    feedback: oralFeedback("Bellissima storia! Hai descritto ogni scena.", "Prova a collegare le scene con \"poi\" e \"alla fine\"."),
  },
  {
    id: "sentence-building",
    label: "Sentence Building",
    icon: Blocks,
    skill: "speaking",
    primary: {
      title: "Word Blocks",
      icon: Blocks,
      blocks: [
        {
          kind: "chips",
          label: "Blocks Shown to Learner",
          addLabel: "Add Block",
          chips: ["vorrei", "un biglietto", "per", "Bologna", "domani"].map((text, index) => ({ id: `b${index}`, text })),
        },
        { kind: "toggle", label: "Shuffle Blocks", description: "Randomize block order each attempt.", value: true },
      ],
    },
    config: speechValidation("Vorrei un biglietto per Bologna domani.", ["vorrei", "biglietto", "Bologna"], "Say the full sentence aloud"),
    feedback: oralFeedback("Frase perfetta e ben pronunciata!", "Ricorda l'ordine: vorrei + un biglietto + per + città."),
  },
  {
    id: "fluency-run",
    label: "Fluency Run-through",
    icon: Wind,
    skill: "speaking",
    primary: {
      title: "Fluency Prompt",
      icon: Wind,
      badge: "60s",
      blocks: [
        { kind: "textarea", label: "Topic Prompt", value: "Describe your ideal train journey across Italy for one minute." },
        { kind: "row", blocks: [
          { kind: "text", label: "Speaking Time (sec)", value: "60" },
          { kind: "text", label: "Max Pause (sec)", value: "3" },
        ] },
      ],
    },
    config: speechValidation("Vorrei viaggiare da Milano a Napoli in Frecciarossa, fermandomi a Firenze e Roma.", ["viaggiare", "fermarmi", "Frecciarossa"], "Keep talking — avoid long pauses"),
    feedback: oralFeedback("Fluido e naturale — ottimo lavoro!", "Prova a parlare senza fermarti più di tre secondi."),
  },
  {
    id: "low-pressure-roleplay",
    label: "Low-Pressure Roleplay",
    icon: Smile,
    skill: "speaking",
    primary: {
      title: "Guided Roleplay",
      icon: Smile,
      badge: "Hints On",
      blocks: [
        { kind: "text", label: "Scenario", value: "Ask a passenger if the seat is free" },
        { kind: "text", label: "Helper Phrase", value: "\"Scusi, è libero questo posto?\"" },
        { kind: "toggle", label: "Show helper phrase", description: "Display the helper phrase before the learner speaks.", value: true },
      ],
    },
    config: speechValidation("Scusi, è libero questo posto?", ["scusi", "libero", "posto"], "No timer · Take your time"),
    feedback: oralFeedback("Perfetto, molto cortese!", "Va bene! Prova ancora con \"Scusi\" all'inizio."),
  },
  {
    id: "situational-qa",
    label: "Situational Q&A",
    icon: MessagesSquare,
    skill: "speaking",
    primary: {
      title: "Situation Card",
      icon: MessagesSquare,
      blocks: [
        { kind: "textarea", label: "Situation", value: "The ticket inspector asks where you are travelling to." },
        { kind: "audio", label: "Inspector Question Audio", fileName: "controllore_dove_va.mp3", meta: "0:02" },
      ],
    },
    config: speechValidation("Vado a Bologna, ecco il mio biglietto.", ["vado a", "biglietto"], "Answer the inspector's question"),
    feedback: oralFeedback("Risposta chiara e completa!", "Ricorda di dire la destinazione: \"Vado a…\"."),
  },
];
