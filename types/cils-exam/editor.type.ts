export interface ChoiceQuestion {
  id: string;
  label: string;
  range: string;
  question: string;
  options: string[];
  correctIndex: number | null;
}

export interface ListeningEditorData {
  dialogues: ChoiceQuestion[];
  announcements: ChoiceQuestion[];
  dialogueAudio: string | null;
  announcementAudio: string | null;
}

export interface ClozeBlank {
  id: string;
  sentence: string;
  answer: string;
}

export interface MatchingText {
  id: string;
  prompt: string;
  key: string;
}

export interface MatchingContinuation {
  key: string;
  text: string;
}

export interface ReadingEditorData {
  passageTitle: string;
  passage: string;
  blanks: ClozeBlank[];
  distractors: string[];
  texts: MatchingText[];
  continuations: MatchingContinuation[];
}

export interface WritingImage {
  id: string;
  fileName: string;
}

export interface ShortMessage {
  id: string;
  title: string;
  prompt: string;
  answer: string;
  points: number;
}

export interface WritingEditorData {
  images: WritingImage[];
  taskTitle: string;
  instructions: string;
  minWords: number;
  maxWords: number;
  answerKey: string;
  rubric: string;
  messageMinWords: number;
  messageMaxWords: number;
  messageRubric: string;
  messages: ShortMessage[];
}

export interface RoleplayRole {
  id: string;
  label: string;
  scenarioTitle: string;
  level: string;
  roleTitle: string;
  prompt: string;
}

export interface MonologueTopic {
  id: string;
  title: string;
  level: string;
  duration: string;
  points: string[];
}

export interface SpeakingEditorData {
  roles: RoleplayRole[];
  topics: MonologueTopic[];
}
