import {
  BookOpenText,
  Brackets,
  Crosshair,
  Footprints,
  ListOrdered,
  Puzzle,
  Repeat2,
  ScrollText,
  Timer,
  Zap,
} from "lucide-react";

import type { QuestionTypeConfig } from "@/types/play-and-learn/question-editor.type";

export const READING_TYPES: QuestionTypeConfig[] = [
  {
    id: "reading-runner",
    label: "Reading Runner",
    icon: Footprints,
    skill: "reading",
    primary: {
      title: "Passage Display",
      icon: BookOpenText,
      badge: "22 Words",
      blocks: [
        { kind: "textarea", label: "Italian Reading Passage", value: "Prima di salire sul treno regionale per Firenze, ricorda di convalidare il biglietto alla macchinetta verde sul binario per evitare la multa.", rows: 4 },
        { kind: "textarea", label: "English Gloss (Toggleable Hint)", value: "Before boarding the regional train to Florence, remember to validate your ticket at the green machine on the platform to avoid a fine." },
        { kind: "toggle", label: "Allow Learner Gloss Toggle", description: "Show an English translation button directly below the passage text.", value: true },
      ],
    },
    config: {
      title: "Comprehension Question & Options",
      icon: ScrollText,
      badge: "3 Options",
      subtitle: "Write the comprehension prompt and select the single correct choice.",
      blocks: [
        { kind: "text", label: "Main Question Title", value: "Che cosa devi fare prima di salire sul treno regionale?" },
        {
          kind: "choices",
          label: "Multiple-Choice Options",
          hint: "Select correct answer",
          letters: true,
          correctId: "a",
          choices: [
            { id: "a", text: "Convalidare il biglietto alla macchinetta verde" },
            { id: "b", text: "Comprare un nuovo biglietto direttamente dal capotreno" },
            { id: "c", text: "Aspettare il treno seduto nella sala d'attesa" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Perfetto! In Italia i biglietti regionali cartacei vanno sempre convalidati alla macchinetta verde prima di salire.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Rileggi principalmente la seconda parte del testo: cosa dice il testo alla macchinetta verde sul binario prima di salire?",
    },
  },
  {
    id: "phrase-matching",
    label: "Phrase Matching",
    icon: Puzzle,
    skill: "reading",
    config: {
      title: "Idiom & Phrase Pairs",
      icon: Puzzle,
      badge: "4 Pairs",
      subtitle: "Match 4 Italian fragments on the left with their matching English translations on the right.",
      blocks: [
        {
          kind: "pairs",
          label: "Phrase Pairs",
          leftLabel: "Italian Fragment",
          rightLabel: "English Meaning",
          pairs: [
            { id: "p1", left: "In bocca al lupo", right: "Good luck" },
            { id: "p2", left: "Avere le mani in pasta", right: "To have a finger in every pie" },
            { id: "p3", left: "Costare un occhio della testa", right: "To cost an arm and a leg" },
            { id: "p4", left: "Prendere due piccioni con una fava", right: "Kill two birds with one stone" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Bravissimo! Hai collegato tutte le espressioni idiomatiche al significato corretto.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Alcune coppie non corrispondono: controlla il senso figurato di ogni modo di dire.",
    },
  },
  {
    id: "timed-synonyms",
    label: "Timed Synonyms",
    icon: Timer,
    skill: "reading",
    primary: {
      title: "Passage & Timer",
      icon: Timer,
      badge: "00:15",
      blocks: [
        { kind: "text", label: "Countdown (Seconds)", value: "15" },
        { kind: "textarea", label: "Passage with [Highlighted] Tokens", value: "Di [solito] prendo un treno [veloce] per arrivare in ufficio. Oggi il treno è [lento], ma sono [contento] di viaggiare.", hint: "4 Highlights" },
        { kind: "toggle", label: "Show Time-Expired Summary", description: "Display missed synonyms when the countdown reaches 00:00.", value: true },
      ],
    },
    config: {
      title: "Target Word & Synonym Options",
      icon: Repeat2,
      badge: "4 Options",
      subtitle: "Select a highlighted passage token to configure its synonym choices.",
      blocks: [
        {
          kind: "chips",
          label: "Highlighted Tokens",
          chips: [
            { id: "t1", text: "solito", highlighted: true },
            { id: "t2", text: "veloce" },
            { id: "t3", text: "lento" },
            { id: "t4", text: "contento" },
          ],
        },
        {
          kind: "choices",
          label: "Synonym Options for \"solito\"",
          correctId: "s1",
          choices: [
            { id: "s1", text: "abituale (usual)" },
            { id: "s2", text: "raro (rare)" },
            { id: "s3", text: "lento (slow)" },
            { id: "s4", text: "chiuso (closed)" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Ottimo! \"Veloce\" è sinonimo di \"rapido\".",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Quasi! Cerca un aggettivo che indica grande rapidità.",
    },
  },
  {
    id: "sentence-jumble",
    label: "Sentence Jumble",
    icon: ListOrdered,
    skill: "reading",
    primary: {
      title: "Story Context",
      icon: BookOpenText,
      badge: "4/4",
      blocks: [
        { kind: "text", label: "Scenario Title", value: "Buying a Train Ticket at Roma Termini" },
        { kind: "text", label: "Learner Instruction", value: "Drag the sentences into the correct chronological order." },
        { kind: "toggle", label: "Auto-Shuffle Sequence on Load", description: "Randomize the sentence order every time the screen loads.", value: true },
      ],
    },
    config: {
      title: "Correct Story Sequence",
      icon: ListOrdered,
      subtitle: "Enter the 4 Italian sentences in the exact target order (1 to 4).",
      blocks: [
        {
          kind: "sequence",
          label: "Target Order",
          addLabel: "Add Block",
          items: [
            { id: "q1", text: "Guardo il tabellone partenze a Roma Termini alle sette." },
            { id: "q2", text: "Compro un biglietto di andata e ritorno per Napoli." },
            { id: "q3", text: "Convalido il biglietto alla macchinetta gialla." },
            { id: "q4", text: "Salgo sul treno e cerco il mio posto a sedere." },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Esatto! La sequenza segue l'ordine logico del viaggio in treno.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Controlla l'ordine cronologico delle azioni prima di salire sul treno.",
    },
  },
  {
    id: "reading-hotspot",
    label: "Reading Hotspot",
    icon: Crosshair,
    skill: "reading",
    primary: {
      title: "Target Clue Prompt",
      icon: Crosshair,
      badge: "4 Zones",
      blocks: [
        { kind: "text", label: "Clue Question", value: "Tap where Luca says when he arrives" },
        { kind: "textarea", label: "Story or Note Content", value: "Ciao Marta! Sono appena salito sul Frecciarossa a Milano. Arrivo a Firenze Santa Maria Novella alle 14:30 in punto. Ho portato due panini e una bottiglia d'acqua per il viaggio. Ci vediamo davanti alla biglietteria centrale!", rows: 5 },
      ],
    },
    config: {
      title: "Hotspot Segments",
      icon: Brackets,
      badge: "1 Correct",
      subtitle: "Split the passage into tappable segments and mark the exact evidence zone.",
      blocks: [
        {
          kind: "choices",
          label: "Tappable Segments",
          hint: "Mark the evidence zone",
          correctId: "z2",
          choices: [
            { id: "z1", text: "Sono appena salito sul Frecciarossa a Milano." },
            { id: "z2", text: "Arrivo a Firenze Santa Maria Novella alle 14:30 in punto." },
            { id: "z3", text: "Ho portato due panini e una bottiglia d'acqua." },
            { id: "z4", text: "Ci vediamo davanti alla biglietteria centrale!" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Esatto! Luca indica l'orario di arrivo nella seconda frase.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Cerca la frase che contiene un orario preciso.",
    },
  },
  {
    id: "cloze-deletion",
    label: "Cloze Deletion",
    icon: Brackets,
    skill: "reading",
    primary: {
      title: "Cloze Passage",
      icon: Brackets,
      badge: "2 Slots",
      blocks: [
        { kind: "text", label: "Learner Instruction", value: "Tap a word from the bank to fill each blank" },
        { kind: "textarea", label: "Passage with [Bracketed] Slots", value: "Prima di salire sul [treno], devo timbrare il [biglietto] alla macchinetta gialla sul binario.", hint: "2 Blanks" },
      ],
    },
    config: {
      title: "Word Bank & Distractor Chips",
      icon: Puzzle,
      badge: "6 Chips",
      subtitle: "Correct answers are highlighted in green; add distractor words below.",
      blocks: [
        {
          kind: "chips",
          label: "Extracted Correct Answers",
          chips: [
            { id: "c1", text: "treno", highlighted: true },
            { id: "c2", text: "biglietto", highlighted: true },
          ],
        },
        {
          kind: "chips",
          label: "Distractor Chips",
          addLabel: "Add Chip",
          chips: [
            { id: "d1", text: "aereo" },
            { id: "d2", text: "valigia" },
            { id: "d3", text: "giornale" },
            { id: "d4", text: "orologio" },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Perfetto! \"treno\" e \"biglietto\" completano correttamente la frase sul viaggio.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Rileggi il contesto: cosa timbri alla macchinetta prima di salire su un mezzo?",
    },
  },
  {
    id: "speed-ticker",
    label: "Speed Ticker",
    icon: Zap,
    skill: "reading",
    primary: {
      title: "Ticker Display",
      icon: Zap,
      badge: "1.2x",
      blocks: [
        { kind: "textarea", label: "Scrolling Ticker Text", value: "Il Frecciarossa 9514 da Milano Centrale per Bologna è in arrivo al binario 7. Si ricorda ai passeggeri di convalidare i biglietti regionali.", rows: 4 },
        { kind: "select", label: "Ticker Speed", value: "1.2x · Brisk", options: ["0.8x · Gentle", "1.0x · Normal", "1.2x · Brisk"] },
      ],
    },
    config: {
      title: "Comprehension Questions",
      icon: ListOrdered,
      badge: "2 Questions",
      subtitle: "Questions shown after the ticker finishes scrolling.",
      blocks: [
        {
          kind: "questions",
          questions: [
            {
              id: "q1",
              prompt: "Da dove parte il treno?",
              correctId: "a",
              options: [
                { id: "a", text: "Milano Centrale" },
                { id: "b", text: "Roma Termini" },
                { id: "c", text: "Napoli Centrale" },
              ],
            },
            {
              id: "q2",
              prompt: "Su quale binario arriva il treno a Bologna?",
              correctId: "b",
              options: [
                { id: "a", text: "Binario 3" },
                { id: "b", text: "Binario 7" },
                { id: "c", text: "Binario 12" },
              ],
            },
          ],
        },
      ],
    },
    feedback: {
      correctLabel: "Correct Answer Feedback",
      correct: "Ottimo! Il treno parte da Milano Centrale e impiega circa due ore.",
      incorrectLabel: "Incorrect Answer Feedback",
      incorrect: "Rileggi la stazione di partenza e la durata del viaggio.",
    },
  },
];
