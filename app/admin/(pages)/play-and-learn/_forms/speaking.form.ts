import {
  AudioWaveform,
  CircleHelp,
  Grid3x3,
  Image as ImageIcon,
  Images,
  MessagesSquare,
  Mic,
  Music2,
  Waves,
} from "lucide-react";

import type { FormBlock, QuestionForm } from "@/types/play-and-learn/question-editor.type";

import { plural, readList } from "../_utils/question-text.util";

const aiHint = (placeholder: string): FormBlock => ({
  kind: "textarea",
  name: "aiHint",
  label: "AI Grading Hint",
  hint: "AI Evaluator",
  description: "Tells the AI what a correct spoken answer needs. Learners never see it.",
  max: 1500,
  rows: 4,
  placeholder,
});

const micHint: FormBlock = {
  kind: "text",
  name: "micHint",
  label: "Mic Stage Hint (Optional)",
  max: 120,
  placeholder: "e.g. Speak naturally · Tap stop when finished",
};

export const SPEAKING_FORMS: QuestionForm[] = [
  {
    id: "roleplay",
    label: "Roleplay",
    icon: Mic,
    description:
      "Configure the spoken roleplay headline, café or travel scenario description, Italian cue phrase, and expected spoken response.",
    initial: {
      headline: "",
      scenario: "",
      cue: "",
      audioFileId: null,
      reference: "",
      keyExpressions: [],
      minimumMatch: 85,
      micHint: "",
    },
    side: {
      title: "Roleplay Prompt Card",
      icon: Mic,
      badge: { text: "Mobile Card" },
      blocks: [
        {
          kind: "text",
          name: "headline",
          label: "Prompt Headline",
          max: 160,
          placeholder: "e.g. Ask for the bill politely",
        },
        {
          kind: "textarea",
          name: "scenario",
          label: "Scenario Description",
          max: 500,
          placeholder: "e.g. You've finished your espresso at a café in Florence. Ask the barista for the bill.",
        },
        {
          kind: "text",
          name: "cue",
          label: "Italian Cue Phrase",
          max: 300,
          placeholder: "e.g. Mi scusi, posso avere il conto?",
        },
        { kind: "audio", name: "audioFileId", label: "Cue Pronunciation Audio (Optional)" },
      ],
    },
    main: {
      title: "Speech Validation & Mic Stage",
      badge: { text: "Voice Input" },
      subtitle: "Define the target Italian phrases and speech match threshold used to validate the learner's spoken reply.",
      blocks: [
        {
          kind: "text",
          name: "reference",
          label: "Reference Model Response",
          max: 500,
          placeholder: "e.g. Mi scusi, posso avere il conto? Grazie mille!",
        },
        {
          kind: "chips",
          name: "keyExpressions",
          label: "Required Key Expressions",
          addLabel: "Add Expression",
          placeholder: "e.g. il conto",
          max: 8,
          length: 120,
        },
        {
          kind: "select",
          name: "minimumMatch",
          label: "Minimum Speech Match",
          options: [
            { value: 70, label: "70% · Beginner" },
            { value: 85, label: "85% · Conversational" },
            { value: 95, label: "95% · Precise" },
          ],
        },
        micHint,
      ],
    },
  },
  {
    id: "shadowing",
    label: "Shadowing",
    icon: AudioWaveform,
    description:
      "Import the native Italian audio clip, set default playback pace, and pair it with the shadowing phrase and English translation.",
    initial: {
      audioFileId: null,
      defaultSpeed: 0.8,
      showSpeedToggle: true,
      instruction: "Listen & repeat together",
      phrase: "",
      translation: "",
    },
    side: {
      title: "Native Audio Import",
      icon: Music2,
      badge: { text: ".mp3 / .wav" },
      blocks: [
        { kind: "audio", name: "audioFileId", label: "Drop native Italian audio or browse" },
        {
          kind: "speed",
          name: "defaultSpeed",
          label: "Default Learner Playback Pace",
          options: [
            { value: 0.8, label: "0.8x Gentle" },
            { value: 1, label: "1.0x Natural" },
          ],
        },
      ],
    },
    main: {
      title: "Shadowing Phrase & Translation",
      badge: { text: "Sync Card" },
      subtitle: "Enter the Italian phrase displayed on the shadowing card and its English translation.",
      blocks: [
        { kind: "text", name: "instruction", label: "Card Eyebrow Instruction", max: 160 },
        {
          kind: "textarea",
          name: "phrase",
          label: "Italian Phrase Headline",
          max: 500,
          rows: 2,
          placeholder: "e.g. Buongiorno! Vorrei un tavolo per due, per favore.",
        },
        {
          kind: "text",
          name: "translation",
          label: "English Translation",
          max: 500,
          placeholder: "e.g. Good morning! I'd like a table for two, please.",
        },
        {
          kind: "toggle",
          name: "showSpeedToggle",
          label: "Show Pace Toggle on Mobile",
          description: "Lets learners switch between 0.8x Gentle and 1.0x Natural while shadowing.",
        },
      ],
    },
  },
  {
    id: "storytelling",
    label: "Storytelling",
    icon: Images,
    description:
      "Import the picture prompt scene, write the storytelling instructions, and configure tappable starter cue chips.",
    initial: {
      imageFileId: null,
      altText: "",
      headline: "",
      instruction: "Describe what's happening in 2–3 sentences. Tap a word chip if you want a cue.",
      cues: ["", "", ""],
      aiHint: "",
    },
    side: {
      title: "Scene Image Import",
      icon: ImageIcon,
      badge: { text: ".jpg / .png" },
      blocks: [
        { kind: "image", name: "imageFileId", label: "Drop scene photo or browse" },
        {
          kind: "text",
          name: "altText",
          label: "Accessible Alt Text",
          max: 300,
          placeholder: "e.g. Traditional Italian pizzeria scene with a pizzaiolo at the oven",
        },
      ],
    },
    main: {
      title: "Story Prompt & Starter Cue Chips",
      badge: {
        text: (content) => plural(readList<string>(content, "cues").filter((cue) => cue.trim()).length, "cue chip"),
      },
      subtitle: "Configure the storytelling prompt and optional Italian word chips learners can tap for inspiration.",
      blocks: [
        {
          kind: "text",
          name: "headline",
          label: "Question Headline",
          max: 160,
          placeholder: "e.g. Tell the story of this scene",
        },
        { kind: "textarea", name: "instruction", label: "Learner Instruction", max: 500, rows: 2 },
        {
          kind: "texts",
          name: "cues",
          label: "Starter Cue Chips (Optional)",
          hint: "Shown below scene",
          placeholders: ["e.g. il pizzaiolo", "e.g. forno a legna", "e.g. pizza margherita"],
          max: 80,
          inline: true,
          optional: true,
        },
        aiHint("e.g. The learner must describe the pizzaiolo baking a pizza in the oven, in at least two sentences."),
      ],
    },
  },
  {
    id: "sentence-building",
    label: "Sentence Building",
    icon: Grid3x3,
    description:
      "Set the three target vocabulary word tiles (Italian + English gloss) and the toggleable spoken example sentence.",
    initial: {
      words: Array.from({ length: 3 }, () => ({ italian: "", english: "" })),
      headline: "Build & say a sentence",
      example: "",
      showExample: true,
      aiHint: "",
    },
    side: {
      title: "Target Word Tiles",
      icon: Grid3x3,
      badge: { text: "3 Words" },
      blocks: [{ kind: "wordTiles", name: "words" }],
    },
    main: {
      title: "Sentence Prompt & Example",
      badge: { text: "Spoken Output" },
      subtitle: "Configure the prompt instruction, toggleable example sentence, and AI grading guidance.",
      blocks: [
        { kind: "text", name: "headline", label: "Prompt Headline", max: 160 },
        {
          kind: "text",
          name: "example",
          label: "Toggleable Example Sentence (Optional)",
          max: 500,
          placeholder: "e.g. Compro il biglietto in stazione prima di partire.",
        },
        {
          kind: "toggle",
          name: "showExample",
          label: "Allow Learner Example Toggle",
          description: "Displays the Example button on the mobile screen so learners can reveal a model sentence.",
        },
        aiHint("e.g. The learner must use all three words in one clear Italian sentence."),
      ],
    },
  },
  {
    id: "fluency-run",
    label: "Fluency Run-through",
    icon: Waves,
    description:
      "Set the open-ended fluency topic and three gentle speaking checkpoints to guide uninterrupted Italian speech.",
    initial: {
      topic: "",
      checkpoints: ["", "", ""],
      micLabel: "Tap to start flow",
      micHint: "",
      helper: "",
      aiHint: "",
    },
    side: {
      title: "Topic & Checkpoints",
      icon: Waves,
      badge: { text: "3 Points" },
      blocks: [
        {
          kind: "text",
          name: "topic",
          label: "Fluency Topic Headline",
          max: 300,
          placeholder: "e.g. Describe your ideal Italian weekend",
        },
        {
          kind: "texts",
          name: "checkpoints",
          label: "Gentle Checkpoints",
          placeholders: ["e.g. Where you go", "e.g. What you eat", "e.g. Who you meet"],
          max: 120,
        },
      ],
    },
    main: {
      title: "Flow Stage & Scenario Helper",
      badge: { text: "Untimed Flow" },
      subtitle: "Configure the low-stress mic prompt, scenario-specific helper text, and AI grading guidance.",
      blocks: [
        {
          kind: "row",
          blocks: [
            { kind: "text", name: "micLabel", label: "Mic Stage Label (Optional)", max: 80 },
            { ...micHint, placeholder: "e.g. Fluency over perfection · pause anytime" },
          ],
        },
        {
          kind: "textarea",
          name: "helper",
          label: "Scenario Helper Text (Optional)",
          hint: "Shown to learner",
          max: 500,
          rows: 2,
          placeholder: "e.g. Mention where you would travel in Italy and one traditional meal you'd enjoy.",
        },
        aiHint("e.g. The learner must describe an ideal weekend and cover the three checkpoints."),
      ],
    },
  },
  {
    id: "low-pressure-roleplay",
    label: "Low-Pressure Roleplay",
    icon: MessagesSquare,
    description: "Import the conversational partner's voice clip, set the partner persona, Italian prompt line, and friendly cue.",
    initial: { partner: "", avatar: "", audioFileId: null, line: "", cue: "", aiHint: "" },
    side: {
      title: "Partner & Audio Import",
      icon: MessagesSquare,
      badge: { text: ".mp3 / .wav" },
      blocks: [
        {
          kind: "row",
          blocks: [
            {
              kind: "text",
              name: "partner",
              label: "Partner Name & Role",
              max: 80,
              placeholder: "e.g. Marco · Barista",
            },
            { kind: "text", name: "avatar", label: "Avatar Letter", max: 2, placeholder: "e.g. M" },
          ],
        },
        { kind: "audio", name: "audioFileId", label: "Partner “Listen” Audio Clip" },
      ],
    },
    main: {
      title: "Partner Bubble & Friendly Cue",
      badge: { text: "No Timer" },
      subtitle: "Write the partner's Italian line and friendly cue for this untimed roleplay prompt.",
      blocks: [
        {
          kind: "text",
          name: "line",
          label: "Partner Italian Line",
          max: 300,
          placeholder: "e.g. Ciao! Cosa ti preparo oggi?",
        },
        {
          kind: "text",
          name: "cue",
          label: "Friendly Cue",
          max: 300,
          placeholder: "e.g. Order a coffee or pastry politely.",
        },
        aiHint("e.g. The learner must order a drink or pastry in Italian in a polite way."),
      ],
    },
  },
  {
    id: "situational-qa",
    label: "Situational Q&A",
    icon: CircleHelp,
    description: "Configure the situational Italian question card, speaker context, and tappable quick answer idea bubbles.",
    initial: { speaker: "", question: "", translation: "", ideas: ["", ""], micHint: "", aiHint: "" },
    side: {
      title: "Situational Question Card",
      icon: CircleHelp,
      badge: { text: "Prompt" },
      blocks: [
        {
          kind: "text",
          name: "speaker",
          label: "Speaker Context Label",
          max: 80,
          placeholder: "e.g. Pharmacist asks",
        },
        {
          kind: "textarea",
          name: "question",
          label: "Italian Question",
          max: 300,
          rows: 2,
          placeholder: "e.g. Da quanti giorni ha questo raffreddore?",
        },
        {
          kind: "text",
          name: "translation",
          label: "English Translation",
          max: 300,
          placeholder: "e.g. How many days have you had this cold?",
        },
        aiHint("e.g. The learner must say since when they have had the cold, such as “da tre giorni”."),
      ],
    },
    main: {
      title: "Quick Answer Ideas",
      badge: { text: "2 Bubbles" },
      subtitle: "Add floating dialogue speech bubbles learners can tap to preview natural spoken replies.",
      blocks: [
        {
          kind: "texts",
          name: "ideas",
          label: "Quick Answer Ideas (Optional)",
          placeholders: ["e.g. Da tre giorni.", "e.g. Solo da ieri sera."],
          max: 160,
          optional: true,
        },
        { ...micHint, placeholder: "e.g. Keep it short and natural" },
      ],
    },
  },
];
