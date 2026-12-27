import type { LucideIcon } from "lucide-react";

import type { PlayLearnSkill } from "./question-bank.type";

export interface EditorChoice {
  id: string;
  text: string;
}

export interface EditorChip {
  id: string;
  text: string;
  highlighted?: boolean;
}

export interface EditorPair {
  id: string;
  left: string;
  right: string;
}

export interface EditorSlot {
  id: string;
  title: string;
  zone: string;
  fileName?: string;
  captionLabel: string;
  caption: string;
  secondaryLabel?: string;
  secondary?: string;
}

export interface EditorQuestion {
  id: string;
  prompt: string;
  options: EditorChoice[];
  correctId: string;
}

export type EditorBlock =
  | { kind: "audio"; label: string; fileName?: string; meta?: string }
  | { kind: "text"; label: string; value: string; hint?: string }
  | { kind: "textarea"; label: string; value: string; hint?: string; rows?: number }
  | { kind: "select"; label: string; value: string; options: string[] }
  | { kind: "row"; blocks: EditorBlock[] }
  | { kind: "toggle"; label: string; description: string; value: boolean }
  | { kind: "choices"; label: string; hint?: string; choices: EditorChoice[]; correctId: string; letters?: boolean }
  | { kind: "chips"; label: string; hint?: string; chips: EditorChip[]; addLabel?: string }
  | { kind: "pairs"; label: string; leftLabel: string; rightLabel: string; pairs: EditorPair[] }
  | { kind: "sequence"; label: string; items: EditorChoice[]; addLabel?: string }
  | { kind: "slots"; media: "audio" | "image"; columns: 2 | 3 | 4; slots: EditorSlot[] }
  | { kind: "questions"; questions: EditorQuestion[] }
  | { kind: "note"; text: string };

export interface EditorCard {
  title: string;
  icon: LucideIcon;
  badge?: string;
  badgeTone?: "lime" | "orange" | "gray";
  subtitle?: string;
  blocks: EditorBlock[];
}

export interface QuestionTypeConfig {
  id: string;
  label: string;
  icon: LucideIcon;
  skill: PlayLearnSkill;
  primary?: EditorCard;
  config: EditorCard;
  feedback: {
    correctLabel: string;
    correct: string;
    incorrectLabel: string;
    incorrect: string;
  };
}
