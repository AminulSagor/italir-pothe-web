import type { LucideIcon } from "lucide-react";

import type { QuestionContent } from "./question-bank.type";

/** Fixed text, or text made from what the admin has typed so far. */
export type DynamicText = string | ((content: QuestionContent) => string);

export type FormBlock =
  | { kind: "audio"; name: string; label: string }
  | { kind: "image"; name: string; label: string }
  | {
      kind: "text" | "textarea";
      name: string;
      label: string;
      max: number;
      placeholder?: string;
      hint?: DynamicText;
      description?: string;
      rows?: number;
    }
  | { kind: "number"; name: string; label: string; min: number; max: number }
  | { kind: "select"; name: string; label: string; options: { value: string | number; label: string }[] }
  | { kind: "speed"; name: string; label: string; options: { value: number; label: string }[] }
  | { kind: "toggle"; name: string; label: string; description: string }
  | { kind: "row"; blocks: FormBlock[] }
  /** Texts with one marked as correct. The position is saved in correctIndex. */
  | { kind: "choices"; name: string; label: string; hint?: string; min: number; max: number; correctLabel?: string }
  /** A fixed number of short texts, such as the three checkpoints. */
  | {
      kind: "texts";
      name: string;
      label: string;
      hint?: string;
      placeholders: string[];
      max: number;
      inline?: boolean;
      /** Empty boxes are left out when saving. */
      optional?: boolean;
    }
  | {
      kind: "chips";
      name: string;
      label: string;
      addLabel: string;
      placeholder: string;
      max: number;
      length: number;
      tone?: "lime" | "gray" | "orange";
      /** Sentence whose [blank] words are shown first as the correct chips. */
      blanksOf?: string;
    }
  /** Shows the words of a sentence. */
  | { kind: "words"; of: string; label: string; hint?: string }
  /** The words of a sentence, one of which is marked. */
  | { kind: "wordPick"; name: string; of: string; label: string }
  | { kind: "pairs"; name: string }
  | { kind: "wordTiles"; name: string }
  | { kind: "sequence"; name: string; min: number; max: number }
  | { kind: "clips"; name: string; itemLabel: string; captionLabel: string; placeholder: string; max: number }
  | { kind: "scenes"; name: string }
  | { kind: "questions"; name: string }
  /** Four options for each [highlighted] word of a passage. */
  | { kind: "synonyms"; name: string; of: string }
  | { kind: "note"; text: string; tone?: "green" | "orange" };

export interface FormBadge {
  text: DynamicText;
  tone?: "lime" | "orange" | "gray";
}

export interface FormCard {
  title: string;
  icon?: LucideIcon;
  badge?: FormBadge;
  subtitle?: string;
  blocks: FormBlock[];
}

export interface QuestionForm {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
  /** Empty form. Also names every field that is sent to the backend. */
  initial: QuestionContent;
  /** Card on the left. Without it the main card takes the full width. */
  side?: FormCard;
  main: FormCard;
  /** Puts both cards inside one card with this heading. */
  joined?: { title: string; subtitle: string; badges: FormBadge[] };
  /** Keeps fields that depend on another field in step with it. */
  sync?: (previous: QuestionContent, next: QuestionContent) => QuestionContent;
  /** Prepares saved content for the form, and form content for saving. */
  fromSaved?: (content: QuestionContent) => QuestionContent;
  toSaved?: (content: QuestionContent) => QuestionContent;
}
