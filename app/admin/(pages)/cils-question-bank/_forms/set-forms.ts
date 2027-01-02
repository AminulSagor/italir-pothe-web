import type { ComponentType } from "react";
import { FileText, ImageIcon, Mail, Megaphone, MessagesSquare, Mic, Shuffle, UsersRound, type LucideIcon } from "lucide-react";

import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type {
  CilsPart,
  ClozeContent,
  ImageWritingContent,
  ListeningContent,
  MatchingContent,
  MessagesContent,
  MonologueContent,
  SetContent,
} from "@/types/cils-exam/question-set.type";

import { AnnouncementsPart, DialoguesPart } from "../_components/editor/listening/listening-part";
import ReadingClozePart from "../_components/editor/reading/reading-cloze-part";
import ReadingMatchingPart from "../_components/editor/reading/reading-matching-part";
import SpeakingMonologuePart from "../_components/editor/speaking/speaking-monologue-part";
import SpeakingRoleplayPart from "../_components/editor/speaking/speaking-roleplay-part";
import WritingImagePart from "../_components/editor/writing/writing-image-part";
import WritingMessagesPart from "../_components/editor/writing/writing-messages-part";
import { readBlanks } from "../_utils/cloze.util";
import { countLabel } from "../_utils/skill-bank.util";
import {
  newCloze,
  newImageWriting,
  newListening,
  newMatching,
  newMessages,
  newMonologue,
  newRoleplay,
} from "./new-content";

export interface SetForm<T extends SetContent = SetContent> {
  title: string;
  description: string;
  breadcrumb: string;
  publishLabel: string;
  tabTitle: string;
  tabSubtitle: string;
  icon: LucideIcon;
  createContent: () => T;
  getCountLabel: (content: T) => string;
  /** Changes what is in the form before it is saved. */
  toSaved?: (content: T) => T;
  Editor: ComponentType;
}

/** Each form gets only its own content, so the list can forget the exact type. */
const form = <T extends SetContent>(values: SetForm<T>) => values as unknown as SetForm;

export const SET_FORMS: Record<CilsSkill, Record<CilsPart, SetForm>> = {
  listening: {
    1: form<ListeningContent>({
      title: "CILS A2 Listening Test Editor",
      description: "Manage the Part 1 (Dialogues) master audio track and three-option comprehension questions.",
      breadcrumb: "Part 1: Dialogues Editor",
      publishLabel: "Save & Publish Test",
      tabTitle: "Part 1 · Dialogues",
      tabSubtitle: "3-option comprehension items",
      icon: MessagesSquare,
      createContent: () => newListening(1),
      getCountLabel: ({ questions }) => countLabel(questions.length, "item"),
      Editor: DialoguesPart,
    }),
    2: form<ListeningContent>({
      title: "CILS A2 Listening Test Editor",
      description: "Manage the Part 2 (Announcements) master audio track and two-option announcement cards.",
      breadcrumb: "Part 2: Announcements Editor",
      publishLabel: "Save & Publish Test",
      tabTitle: "Part 2 · Announcements",
      tabSubtitle: "2-option public announcement cards",
      icon: Megaphone,
      createContent: () => newListening(2),
      getCountLabel: ({ questions }) => countLabel(questions.length, "card"),
      Editor: AnnouncementsPart,
    }),
  },
  reading: {
    1: form<ClozeContent>({
      title: "Reading Runner Question Bank – Part 1",
      description: "Manage the Part 1 (Cloze Passage) Italian reading text, numbered blanks and distractor words.",
      breadcrumb: "Part 1: Cloze Passage",
      publishLabel: "Save & Publish Bank",
      tabTitle: "Part 1 · Cloze Passage",
      tabSubtitle: "Blanks & word selection bank",
      icon: FileText,
      createContent: newCloze,
      getCountLabel: ({ passage }) => countLabel(readBlanks(passage).length, "blank"),
      toSaved: (content) => ({ ...content, distractors: content.distractors.filter((word) => word.trim()) }),
      Editor: ReadingClozePart,
    }),
    2: form<MatchingContent>({
      title: "Reading Runner Question Bank – Part 2",
      description: "Manage Part 2 (Text Matching) short Italian notices and their sentence continuations.",
      breadcrumb: "Part 2: Text Matching",
      publishLabel: "Save & Publish Bank",
      tabTitle: "Part 2 · Text Matching",
      tabSubtitle: "Notices matched to lettered continuations",
      icon: Shuffle,
      createContent: newMatching,
      getCountLabel: ({ texts }) => countLabel(texts.length, "item"),
      Editor: ReadingMatchingPart,
    }),
  },
  writing: {
    1: form<ImageWritingContent>({
      title: "Writing Question Bank – Part 1",
      description:
        "Create and configure a Part 1 (Image Description) writing prompt, word count limits, model answer key, and grading criteria.",
      breadcrumb: "Part 1: Image Description",
      publishLabel: "Save & Publish Question",
      tabTitle: "Part 1 · Image Description",
      tabSubtitle: "Two scene images, the student picks one",
      icon: ImageIcon,
      createContent: newImageWriting,
      getCountLabel: ({ minWords, maxWords }) => `${minWords}–${maxWords} words`,
      Editor: WritingImagePart,
    }),
    2: form<MessagesContent>({
      title: "Writing Question Bank – Part 2",
      description:
        "Configure up to three incoming Italian prompt messages, set word count constraints per reply, and define answer keys and scoring rubrics.",
      breadcrumb: "Part 2: 3 Short Messages",
      publishLabel: "Save & Publish Question",
      tabTitle: "Part 2 · 3 Short Messages",
      tabSubtitle: "Incoming prompts & short replies",
      icon: Mail,
      createContent: newMessages,
      getCountLabel: ({ messages }) => countLabel(messages.length, "message"),
      Editor: WritingMessagesPart,
    }),
  },
  speaking: {
    1: form({
      title: "Oral Question Bank – Part 1",
      description: "Create and configure Part 1 (Roleplay Dialogue) scenario prompts for two roles.",
      breadcrumb: "Part 1: Roleplay",
      publishLabel: "Save & Publish Question",
      tabTitle: "Part 1 · Roleplay Dialogue",
      tabSubtitle: "Two roleplay scenario prompts",
      icon: UsersRound,
      createContent: newRoleplay,
      getCountLabel: () => "2 roles",
      Editor: SpeakingRoleplayPart,
    }),
    2: form<MonologueContent>({
      title: "Oral Question Bank – Part 2",
      description:
        "Define two custom Part 2 (Solo Monologue) scenario options for candidates and configure the speaking time limit.",
      breadcrumb: "Part 2: Monologue",
      publishLabel: "Save & Publish Question",
      tabTitle: "Part 2 · Monologue",
      tabSubtitle: "Solo topic prompts & speaking limit",
      icon: Mic,
      createContent: newMonologue,
      getCountLabel: ({ speakingSeconds }) => `${speakingSeconds}s limit`,
      Editor: SpeakingMonologuePart,
    }),
  },
};
