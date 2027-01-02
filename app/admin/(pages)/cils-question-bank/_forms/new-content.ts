import type {
  ClozeContent,
  ImageWritingContent,
  ListeningContent,
  ListeningQuestion,
  MatchingContent,
  MessagesContent,
  MonologueContent,
  RoleplayContent,
} from "@/types/cils-exam/question-set.type";

/** How a new form looks. The admin can add and remove questions. */
const NEW_QUESTIONS = 6;
const NEW_CONTINUATIONS = 8;

const repeat = <T,>(count: number, create: () => T): T[] => Array.from({ length: count }, create);

export const OPTION_COUNTS = { 1: 3, 2: 2 } as const;

export const newListeningQuestion = (part: 1 | 2): ListeningQuestion => ({
  start: "",
  end: "",
  question: "",
  options: repeat(OPTION_COUNTS[part], () => ""),
  correctIndex: null,
});

export const newListening = (part: 1 | 2): ListeningContent => ({
  audioFileId: null,
  questions: repeat(NEW_QUESTIONS, () => newListeningQuestion(part)),
});

export const newCloze = (): ClozeContent => ({ passageTitle: "", passage: "", distractors: repeat(3, () => "") });

export const newMatching = (): MatchingContent => ({
  continuations: repeat(NEW_CONTINUATIONS, () => ""),
  texts: repeat(NEW_QUESTIONS, () => ({ prompt: "", key: "" })),
});

export const newImageWriting = (): ImageWritingContent => ({
  taskTitle: "Descrivi l'immagine",
  instructions:
    "Scegli 1 immagine su 2. Guarda l'immagine. Scrivi che cosa vedi: il luogo, le persone e che cosa fanno. Scrivi da 40 a 60 parole.",
  minWords: 40,
  maxWords: 60,
  images: repeat(2, () => ({ imageFileId: null, modelAnswer: "", gradingCriteria: "" })),
});

export const newMessage = () => ({ title: "", prompt: "", modelAnswer: "" });

export const newMessages = (): MessagesContent => ({
  minWords: 15,
  maxWords: 30,
  gradingCriteria: "",
  messages: repeat(3, newMessage),
});

export const newRoleplay = (): RoleplayContent => ({
  roles: repeat(2, () => ({ scenarioTitle: "", roleTitle: "", prompt: "" })),
});

export const newMonologue = (): MonologueContent => ({
  instructions: "Scegli 1 argomento su 2 e parla per circa 1 minuto e mezzo.",
  speakingSeconds: 90,
  prepSeconds: 30,
  topics: repeat(2, () => ({ title: "", prompt: "" })),
});
