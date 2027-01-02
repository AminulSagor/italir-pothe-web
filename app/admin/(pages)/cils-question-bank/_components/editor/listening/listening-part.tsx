"use client";

import { Megaphone, MessagesSquare } from "lucide-react";

import type { CilsPart, ListeningContent, ListeningQuestion } from "@/types/cils-exam/question-set.type";

import { newListeningQuestion } from "../../../_forms/new-content";
import { changeItem, removeItem, useSetForm } from "../../../_hooks/use-set-form";
import AddButton from "../shared/add-button";
import AudioTrackCard from "../shared/audio-track-card";
import ChoiceQuestionCard from "../shared/choice-question-card";
import SectionCard from "../shared/section-card";

const MAX_QUESTIONS = 20;

const TEXTS = {
  1: {
    icon: MessagesSquare,
    title: "Part 1: Dialogues",
    subtitle: "Upload the continuous Part 1 dialogue track and edit the comprehension items.",
    countName: "items",
    itemName: "Dialogue",
    optionCount: 3,
    questionLabel: "Question Text",
    optionsLabel: "3 Options (Select Correct Key)",
  },
  2: {
    icon: Megaphone,
    title: "Part 2: Announcements",
    subtitle: "Upload the shared Part 2 master audio track and configure public announcement options.",
    countName: "cards",
    itemName: "Announcement",
    optionCount: 2,
    questionLabel: "Announcement Description / Prompt",
    optionsLabel: "2 Option Fields (Select Correct Key)",
  },
};

const ListeningPart = ({ part }: { part: CilsPart }) => {
  const { content, update } = useSetForm<ListeningContent>();
  const text = TEXTS[part];
  const count = content.questions.length;

  const setQuestions = (change: (questions: ListeningQuestion[]) => ListeningQuestion[]) =>
    update((current) => ({ ...current, questions: change(current.questions) }));

  return (
    <SectionCard
      icon={text.icon}
      title={text.title}
      badge={`${count} ${text.countName} · ${text.optionCount} options each`}
      subtitle={text.subtitle}
    >
      <AudioTrackCard title={`Master Audio Track (Part ${part})`} />

      <div className="grid gap-4 lg:grid-cols-2">
        {content.questions.map((question, index) => (
          <ChoiceQuestionCard
            key={index}
            item={question}
            label={`${text.itemName} ${index + 1}`}
            questionLabel={text.questionLabel}
            optionsLabel={text.optionsLabel}
            onChange={(patch) => setQuestions((questions) => changeItem(questions, index, patch))}
            onDelete={() => setQuestions((questions) => removeItem(questions, index))}
          />
        ))}
      </div>

      <AddButton
        label={`Add ${text.itemName}`}
        disabled={count >= MAX_QUESTIONS}
        onClick={() => setQuestions((questions) => [...questions, newListeningQuestion(part)])}
      />
    </SectionCard>
  );
};

export const DialoguesPart = () => <ListeningPart part={1} />;

export const AnnouncementsPart = () => <ListeningPart part={2} />;
