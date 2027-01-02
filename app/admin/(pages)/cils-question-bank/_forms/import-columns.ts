import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type { BulkSet, CilsPart, SetContent } from "@/types/cils-exam/question-set.type";

import { newCloze, newImageWriting, newMatching, newMessages, newMonologue, newRoleplay } from "./new-content";

/** Listening has its own import: one audio with one sheet of questions. */
export type ImportSkill = Exclude<CilsSkill, "listening">;

export interface ImportColumn {
  name: string;
  /** Where the value belongs, as in the messages of the backend. */
  path: string;
  kind?: "number" | "words" | "matches";
  /** Tells an AI or a person what to write. */
  help: string;
  sample: string;
}

interface ImportFormat {
  columns: ImportColumn[];
  /** Columns to fix when a problem is about more than one of them. */
  relatedColumns: string[];
  sampleTitle: string;
  createContent: () => SetContent;
}

export const PART_COLUMN = "Part";
export const TITLE_COLUMN = "Question Title";

const text = (name: string, path: string, help: string, sample: string): ImportColumn => ({ name, path, help, sample });

const wordLimits = (least: string, most: string): ImportColumn[] => [
  { name: "Min Words", path: "minWords", kind: "number", help: `lowest number of words, usually ${least}`, sample: least },
  { name: "Max Words", path: "maxWords", kind: "number", help: `highest number of words, usually ${most}`, sample: most },
];

const WORD_LIMIT_COLUMNS = ["Min Words", "Max Words"];

const SAMPLE_CRITERIA =
  "Task completion: describes the place, the people and the actions. Grammar: correct present tense and articles. Vocabulary: suitable A2 words.";

const SAMPLE_MESSAGES = [
  {
    title: "Invito a cena",
    prompt: "Ciao! Sabato sera organizzo una cena a casa mia. Puoi venire? Cosa preferisci mangiare?",
    reply: "Ciao! Grazie per l'invito, vengo molto volentieri sabato sera. Preferisco mangiare la pasta e porto un dolce.",
  },
  {
    title: "Cambio orario del cinema",
    prompt: "Scusa, oggi non posso andare al cinema alle 18. Possiamo vederci domani alla stessa ora?",
    reply: "Non ti preoccupare! Domani alle 18 va benissimo per me. Ci vediamo davanti al cinema alle 17:45.",
  },
  {
    title: "Gita a Firenze",
    prompt: "Domenica vado a Firenze in treno con Marco. Vuoi venire con noi? A che ora preferisci partire?",
    reply: "Sì, vengo con piacere! Preferisco partire la mattina presto, verso le 8:30, così abbiamo tutto il giorno libero.",
  },
];

export const IMPORT_FORMATS: Record<ImportSkill, Record<CilsPart, ImportFormat>> = {
  reading: {
    1: {
      createContent: newCloze,
      relatedColumns: ["Passage", "Distractors"],
      sampleTitle: "Il Centro per l'impiego",
      columns: [
        text("Passage Title", "passageTitle", "title of the Italian text", "Il Centro per l'impiego"),
        text(
          "Passage",
          "passage",
          "an Italian text with 6 missing words. Put every missing word in [square brackets] and one solved example in {curly braces}. All of these words must be different",
          "Il Centro per l'impiego è un ufficio {pubblico} che aiuta le persone a trovare lavoro. Gli operatori [controllano] con te i tuoi documenti. Al Centro puoi anche [leggere] gli annunci di lavoro. Il servizio è [gratuito] per tutti i cittadini. Al primo incontro devi portare il [codice] fiscale. L'ufficio è aperto la [mattina] dalle 9 alle 13. Il martedì è aperto anche il [pomeriggio].",
        ),
        {
          name: "Distractors",
          path: "distractors",
          kind: "words",
          help: "3 extra words that are not in the text, separated by |",
          sample: "scrivono | aperte | sera",
        },
      ],
    },
    2: {
      createContent: newMatching,
      relatedColumns: ["Continuations", "Texts"],
      sampleTitle: "Avvisi del quartiere",
      columns: [
        {
          name: "Continuations",
          path: "continuations",
          kind: "words",
          help: "8 Italian sentences separated by |. The first is A, the second is B and so on. 2 of them fit no text",
          sample:
            "Puoi presentare la domanda online. | Il biglietto costa 1,50 euro. | Sarà aperta anche il sabato mattina. | La prima lezione è gratis.",
        },
        {
          name: "Texts",
          path: "texts",
          kind: "matches",
          help: "6 short Italian notices separated by |. After each one write => and the letter of its continuation",
          sample:
            "Biblioteca comunale: da lunedì cambia orario. => C | Asilo nido: sono aperte le iscrizioni. => A | Palestra Olimpia: corsi di yoga e nuoto. => D",
        },
      ],
    },
  },
  writing: {
    1: {
      createContent: newImageWriting,
      relatedColumns: WORD_LIMIT_COLUMNS,
      sampleTitle: "Descrivi l'immagine: pizzeria e aula",
      columns: [
        text("Task Title", "taskTitle", "title of the task in Italian", "Descrivi l'immagine"),
        text(
          "Instructions",
          "instructions",
          "instructions in Italian, starting with: Scegli 1 immagine su 2.",
          newImageWriting().instructions,
        ),
        ...wordLimits("40", "60"),
        ...[
          "Nell'immagine vedo un pizzaiolo che lavora in una pizzeria. Indossa un grembiule bianco e mette una pizza nel forno a legna. Sul tavolo ci sono pomodori e mozzarella. Il pizzaiolo sorride e sembra contento. L'ambiente è caldo e molto accogliente.",
          "Nell'immagine vedo una classe con sei studenti e un'insegnante. L'insegnante è in piedi vicino alla lavagna e spiega la lezione. Gli studenti sono seduti intorno a un tavolo e ascoltano. Sul tavolo ci sono libri e quaderni. La classe è luminosa.",
        ].flatMap((answer, index) => [
          text(
            `Image ${index + 1} Model Answer`,
            `images[${index + 1}].modelAnswer`,
            `a good Italian answer about picture ${index + 1}. The pictures are uploaded later by hand`,
            answer,
          ),
          text(
            `Image ${index + 1} Grading Criteria`,
            `images[${index + 1}].gradingCriteria`,
            `what to check in an answer about picture ${index + 1}`,
            SAMPLE_CRITERIA,
          ),
        ]),
      ],
    },
    2: {
      createContent: newMessages,
      relatedColumns: WORD_LIMIT_COLUMNS,
      sampleTitle: "Tre brevi messaggi: cena, cinema e gita",
      columns: [
        ...wordLimits("15", "30"),
        text(
          "Grading Criteria",
          "gradingCriteria",
          "what to check in the replies",
          "Answers every question of the message. Correct verbs and prepositions. Friendly and polite style.",
        ),
        ...SAMPLE_MESSAGES.flatMap((message, index) => [
          text(
            `Message ${index + 1} Title`,
            `messages[${index + 1}].title`,
            "short title of the message, can be empty",
            message.title,
          ),
          text(
            `Message ${index + 1}`,
            `messages[${index + 1}].prompt`,
            `Italian message ${index + 1} that the student receives`,
            message.prompt,
          ),
          text(
            `Message ${index + 1} Reply`,
            `messages[${index + 1}].modelAnswer`,
            `a good Italian reply to message ${index + 1}`,
            message.reply,
          ),
        ]),
      ],
    },
  },
  speaking: {
    1: {
      createContent: newRoleplay,
      relatedColumns: [],
      sampleTitle: "Visita medica e reclamo in albergo",
      columns: [
        {
          scenario: "Dal medico",
          role: "Paziente",
          prompt:
            "Telefoni allo studio medico. Vuoi prenotare una visita. Spiega il tuo problema, chiedi il giorno e l'ora e domanda quali documenti devi portare.",
        },
        {
          scenario: "In albergo",
          role: "Cliente",
          prompt:
            "Sei in albergo e la tua camera è rumorosa. Parla con la reception, spiega il problema e chiedi di cambiare camera.",
        },
      ].flatMap((sample, index) => {
        const name = `Role ${index === 0 ? "A" : "B"}`;
        const path = `roles[${index + 1}]`;

        return [
          text(`${name} Scenario Title`, `${path}.scenarioTitle`, `title of the situation of ${name} in Italian`, sample.scenario),
          text(`${name} Title`, `${path}.roleTitle`, "who the student is in this situation", sample.role),
          text(
            `${name} Scenario Prompt`,
            `${path}.prompt`,
            "the situation in Italian and what the student must do. The AI also uses it to give marks. Role A and Role B are two different situations",
            sample.prompt,
          ),
        ];
      }),
    },
    2: {
      createContent: newMonologue,
      relatedColumns: [],
      sampleTitle: "Giornata tipica e festa importante",
      columns: [
        text("Instructions", "instructions", "instructions in Italian for the student", newMonologue().instructions),
        {
          name: "Speaking Seconds",
          path: "speakingSeconds",
          kind: "number",
          help: "speaking time in seconds, usually 90",
          sample: "90",
        },
        {
          name: "Prep Seconds",
          path: "prepSeconds",
          kind: "number",
          help: "time to prepare in seconds, usually 30",
          sample: "30",
        },
        ...[
          {
            title: "La tua giornata tipica",
            prompt: "Puoi parlare di: a che ora ti alzi, cosa fai la mattina, il lavoro o la scuola, cosa fai la sera.",
          },
          {
            title: "Una festa importante nel tuo Paese",
            prompt: "Puoi parlare di: quando è, con chi la passi, cosa fate insieme, cosa mangiate di speciale.",
          },
        ].flatMap((sample, index) => [
          text(`Option ${index + 1} Title`, `topics[${index + 1}].title`, `title of topic ${index + 1} in Italian`, sample.title),
          text(
            `Option ${index + 1} Setup`,
            `topics[${index + 1}].prompt`,
            `what the student can talk about in topic ${index + 1}, in Italian`,
            sample.prompt,
          ),
        ]),
      ],
    },
  },
};

const splitList = (cell: string): string[] =>
  cell
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);

const readCell = (kind: ImportColumn["kind"], cell: string): unknown => {
  // Any other text is sent as it is, so that it is reported.
  if (kind === "number") return /^\d+$/.test(cell) ? Number(cell) : cell;
  if (kind === "words") return splitList(cell);
  if (kind === "matches") {
    return splitList(cell).map((item) => {
      const arrow = item.lastIndexOf("=>");

      return arrow < 0
        ? { prompt: item, key: "" }
        : { prompt: item.slice(0, arrow).trim(), key: item.slice(arrow + 2).trim().toUpperCase() };
    });
  }
  return cell;
};

/** An empty cell keeps what a new form has in that place. */
export const readContent = (
  { columns, createContent }: ImportFormat,
  cells: Record<string, string>,
): BulkSet["content"] => {
  const content = createContent() as unknown as Record<string, unknown>;

  columns.forEach(({ name, path, kind }) => {
    const cell = (cells[name] ?? "").trim();
    const isList = kind === "words" || kind === "matches";
    const [field, position, item] = path.split(/\[|\]\.?/).filter(Boolean);

    if (!cell && !isList) return;
    if (position) {
      (content[field] as Record<string, unknown>[])[Number(position) - 1][item] = readCell(kind, cell);
    } else content[field] = readCell(kind, cell);
  });

  if (Array.isArray(content.messages)) {
    // The file always has three messages, but fewer are allowed.
    const messages = content.messages as Record<string, string>[];

    while (messages.length && !Object.values(messages[messages.length - 1]).some(Boolean)) messages.pop();
  }
  return content;
};
