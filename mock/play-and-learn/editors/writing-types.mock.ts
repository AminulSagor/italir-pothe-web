import {
  Brain,
  FileSearch,
  Headphones,
  MessageSquareReply,
  PencilLine,
  SpellCheck,
  TextCursorInput,
  Timer,
  Wand2,
} from "lucide-react";

import type { QuestionTypeConfig } from "@/types/play-and-learn/question-editor.type";

export const WRITING_TYPES: QuestionTypeConfig[] = [
  {
    id: "quick-reply",
    label: "Quick Reply",
    icon: MessageSquareReply,
    skill: "writing",
    primary: {
      title: "Message Source & Media",
      icon: MessageSquareReply,
      blocks: [
        { kind: "text", label: "Sender Name", value: "Luca" },
        { kind: "select", label: "Illustration Preset", value: "Luca (Default Dialogue Card)", options: ["Luca (Default Dialogue Card)", "Marta (Text Bubble)", "Station Notice"] },
        { kind: "row", blocks: [
          { kind: "text", label: "Min Reading Words", value: "8" },
          { kind: "text", label: "Max Reading Words", value: "35" },
        ] },
      ],
    },
    config: {
      title: "Quick Reply Configuration",
      icon: PencilLine,
      badge: "Reading Excerpt",
      subtitle: "Configure the Italian reading excerpt, comprehension question, and key meaning phrases.",
      blocks: [
        { kind: "text", label: "Task Headline", value: "Analyze Luca's message" },
        { kind: "textarea", label: "Italian Reading Excerpt", value: "Stasera facciamo una pizza alle otto? Dimmi se puoi venire o a che ora arrivi." },
        { kind: "text", label: "Comprehension Question (English)", value: "What is Luca inviting the reader to do tonight, and at what time?" },
        {
          kind: "chips",
          label: "Key Comprehension Phrases",
          addLabel: "Add Phrase",
          chips: [
            { id: "k1", text: "alle otto", highlighted: true },
            { id: "k2", text: "una pizza", highlighted: true },
            { id: "k3", text: "stasera", highlighted: true },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Ottimo! Hai colto l'invito di Luca a mangiare una pizza alle otto.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Non proprio! Rileggi l'invito di Luca e verifica bene l'orario stabilito.",
    },
  },
  {
    id: "dictation",
    label: "Dictation",
    icon: Headphones,
    skill: "writing",
    primary: {
      title: "Dictation Audio",
      icon: Headphones,
      badge: "Optional Audio",
      blocks: [{ kind: "audio", label: "Drop Italian passage audio or browse", fileName: "LUCA_PASSAGE_A2.MP3", meta: "0:04 · 0.75x Ready" }],
    },
    config: {
      title: "Dictation Configuration",
      icon: PencilLine,
      badge: "Exact Text",
      subtitle: "Set the exact sentence learners must write while listening.",
      blocks: [
        { kind: "textarea", label: "Expected Written Sentence", value: "Vorrei un biglietto per Napoli, per favore." },
        { kind: "row", blocks: [
          { kind: "select", label: "Replays Allowed", value: "3 replays", options: ["1 replay", "2 replays", "3 replays", "Unlimited"] },
          { kind: "select", label: "Typo Tolerance", value: "1 character", options: ["Exact", "1 character", "2 characters"] },
        ] },
        { kind: "toggle", label: "Accent-sensitive grading", description: "Require correct accents (è, à, ù) to mark the answer correct.", value: false },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Perfetto! Hai scritto la frase esattamente come l'hai sentita.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Riascolta lentamente e controlla la destinazione del biglietto.",
    },
  },
  {
    id: "error-spotting",
    label: "Error Spotting",
    icon: FileSearch,
    skill: "writing",
    primary: {
      title: "Text Analysis & Context",
      icon: FileSearch,
      badge: "Text Only",
      blocks: [
        { kind: "text", label: "Analysis Focus", value: "Agreement & Context Clue" },
        { kind: "text", label: "Passage Meaning (English)", value: "Tonight we are eating a pizza straight." },
      ],
    },
    config: {
      title: "Error Spotting Configuration",
      icon: SpellCheck,
      badge: "1/4 Error Spotting",
      subtitle: "Mark the target token in the reading excerpt and add the expected correction and choice chips.",
      blocks: [
        { kind: "text", label: "Task Headline", value: "Scan the text and tap the mismatch" },
        {
          kind: "chips",
          label: "Passage Tokens (Tap to Mark Target Token)",
          chips: [
            { id: "t1", text: "Stasera" },
            { id: "t2", text: "mangiamo" },
            { id: "t3", text: "un", highlighted: true },
            { id: "t4", text: "pizza" },
            { id: "t5", text: "alle" },
            { id: "t6", text: "otto" },
          ],
        },
        { kind: "row", blocks: [
          { kind: "text", label: "Expected Match / Correction", value: "una" },
          { kind: "text", label: "Analysis Choice Chips", value: "una, i, gli" },
        ] },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Esatto! \"Pizza\" è femminile singolare, quindi si legge l'articolo indeterminativo \"una\".",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Quasi! Controlla l'accordo tra l'articolo e il sostantivo femminile \"pizza\".",
    },
  },
  {
    id: "reconstruction",
    label: "Reconstruction",
    icon: Wand2,
    skill: "writing",
    primary: {
      title: "Source Sentence",
      icon: Wand2,
      blocks: [
        { kind: "textarea", label: "Original Italian Sentence", value: "Avete un tavolo per due alle otto?" },
        { kind: "toggle", label: "Show English Translation", description: "Display the English meaning on the learner screen.", value: true },
      ],
    },
    config: {
      title: "Reconstruction Configuration",
      icon: PencilLine,
      badge: "Text Segments",
      subtitle: "Split the sentence into segments learners must rebuild, and add distractors.",
      blocks: [
        { kind: "text", label: "Task Headline", value: "Rebuild the restaurant request" },
        {
          kind: "chips",
          label: "Sentence Segments",
          chips: ["Avete", "un", "tavolo", "per", "due"].map((text, index) => ({ id: `s${index}`, text, highlighted: true })),
        },
        {
          kind: "chips",
          label: "Distractor Segments",
          addLabel: "Add Distractor",
          chips: [
            { id: "x1", text: "sedia" },
            { id: "x2", text: "tre" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Ottimo! La frase è grammaticalmente perfetta.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Rivedi l'ordine: soggetto, verbo e complemento \"un tavolo per due\".",
    },
  },
  {
    id: "rapid-recall",
    label: "Rapid Recall",
    icon: Timer,
    skill: "writing",
    primary: {
      title: "Timer & Challenge Settings",
      icon: Timer,
      badge: "Text Only",
      blocks: [
        { kind: "row", blocks: [
          { kind: "text", label: "Countdown (sec)", value: "15" },
          { kind: "text", label: "Speed Bonus XP", value: "+5 XP" },
        ] },
        { kind: "text", label: "Target Length", value: "1–3 words" },
        { kind: "note", text: "No audio or image needed. Learners use the 15s countdown to identify the matching Italian synonym or definition." },
      ],
    },
    config: {
      title: "Rapid Recall Configuration",
      icon: Brain,
      badge: "Timed Sprint",
      subtitle: "Configure the reading context label, target Italian term, accepted meanings, and quick-tap option chips.",
      blocks: [
        { kind: "text", label: "Task Headline", value: "Match the meaning before time's up" },
        { kind: "text", label: "Context Pill Label", value: "Train station notice" },
        { kind: "text", label: "Target Word or Phrase (Italian)", value: "Il binario" },
        { kind: "text", label: "Accepted Synonyms & Meanings", value: "Track / Platform" },
        {
          kind: "chips",
          label: "Quick-Tap Option Chips",
          addLabel: "Add Chip",
          chips: [
            { id: "o1", text: "Platform", highlighted: true },
            { id: "o2", text: "Track", highlighted: true },
            { id: "o3", text: "Ticket" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Esatto! Ottimo lavoro — hai abbinato \"Il binario\" al significato corretto.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Quasi! In stazione, \"Il binario\" indica la piattaforma da cui parte il treno.",
    },
  },
  {
    id: "fill-blank",
    label: "Fill-in-the-Blank",
    icon: TextCursorInput,
    skill: "writing",
    primary: {
      title: "Sentence Context",
      icon: TextCursorInput,
      blocks: [
        { kind: "text", label: "Scenario", value: "At the ticket office" },
        { kind: "text", label: "English Hint", value: "I would like a return ticket." },
      ],
    },
    config: {
      title: "Fill-in-the-Blank Configuration",
      icon: PencilLine,
      badge: "Typed Answer",
      subtitle: "Wrap the word learners must type in brackets and list accepted spellings.",
      blocks: [
        { kind: "text", label: "Sentence with [Blank]", value: "Vorrei un biglietto di andata e [ritorno]." },
        {
          kind: "chips",
          label: "Accepted Answers",
          addLabel: "Add Answer",
          chips: [{ id: "a1", text: "ritorno", highlighted: true }],
        },
        { kind: "toggle", label: "Show first-letter hint", description: "Reveal the first letter after one wrong attempt.", value: true },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Perfetto! \"Andata e ritorno\" significa round trip.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Pensa al contrario di \"andata\".",
    },
  },
  {
    id: "free-recall",
    label: "Free Recall",
    icon: Brain,
    skill: "writing",
    primary: {
      title: "Recall Prompt",
      icon: Brain,
      blocks: [
        { kind: "textarea", label: "Prompt Shown to Learner", value: "Write three things you might say at a train ticket office." },
        { kind: "row", blocks: [
          { kind: "text", label: "Min Words", value: "12" },
          { kind: "text", label: "Time Limit (sec)", value: "90" },
        ] },
      ],
    },
    config: {
      title: "Free Recall Grading",
      icon: SpellCheck,
      badge: "AI Assisted",
      subtitle: "List the key expressions the grader should look for in the learner's answer.",
      blocks: [
        {
          kind: "chips",
          label: "Target Expressions",
          addLabel: "Add Expression",
          chips: [
            { id: "e1", text: "un biglietto", highlighted: true },
            { id: "e2", text: "per favore", highlighted: true },
            { id: "e3", text: "a che ora", highlighted: true },
            { id: "e4", text: "quanto costa" },
          ],
        },
        { kind: "select", label: "Minimum Expressions to Pass", value: "2 of 4", options: ["1 of 4", "2 of 4", "3 of 4", "4 of 4"] },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Bravo! Hai usato le espressioni chiave della biglietteria.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Prova a includere \"un biglietto\" e \"per favore\".",
    },
  },
];
