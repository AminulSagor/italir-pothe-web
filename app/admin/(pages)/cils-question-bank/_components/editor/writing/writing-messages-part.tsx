"use client";

import { ClipboardList, Mail, Ruler, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { MessagesContent } from "@/types/cils-exam/question-set.type";

import { newMessage } from "../../../_forms/new-content";
import { changeItem, removeItem, useSetForm } from "../../../_hooks/use-set-form";
import { countWords } from "../../../_utils/word-count.util";
import AddButton from "../shared/add-button";
import NumberField from "../shared/number-field";
import SectionCard from "../shared/section-card";
import SubCard from "../shared/sub-card";

const MAX_MESSAGES = 3;

const WritingMessagesPart = () => {
  const { content, update } = useSetForm<MessagesContent>();
  const { minWords, maxWords, messages } = content;

  const setField = <K extends keyof MessagesContent>(name: K, value: MessagesContent[K]) =>
    update((current) => ({ ...current, [name]: value }));

  const setMessages = (change: (items: MessagesContent["messages"]) => MessagesContent["messages"]) =>
    update((current) => ({ ...current, messages: change(current.messages) }));

  return (
    <SectionCard
      icon={Mail}
      title="Part 2: Short Message Replies (Up to 3 Messages)"
      badge={`${messages.length} / ${MAX_MESSAGES} messages`}
      subtitle="Input each incoming Italian message, expected reply key, and per-reply word count limits."
      meta={`${minWords}–${maxWords} words / reply`}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <SubCard
          icon={Ruler}
          title="Word Count Constraints (Per Reply)"
          badge={
            <ToneBadge tone="lime">
              {minWords}–{maxWords} words
            </ToneBadge>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <NumberField
              label="Min Words / Reply"
              suffix="words"
              value={minWords}
              onChange={(value) => setField("minWords", value)}
            />
            <NumberField
              label="Max Words / Reply"
              suffix="words"
              value={maxWords}
              onChange={(value) => setField("maxWords", value)}
            />
          </div>
        </SubCard>
        <SubCard icon={ClipboardList} title="Scoring Rubric & Assessment Criteria">
          <LabeledTextarea
            label="Grading Criteria"
            rows={5}
            value={content.gradingCriteria}
            onChange={(event) => setField("gradingCriteria", event.target.value)}
          />
        </SubCard>
      </div>

      {messages.map((message, index) => (
        <div key={index} className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
          <div className="flex items-center justify-between gap-2">
            <ToneBadge tone="lime">Message {index + 1}</ToneBadge>
            <input
              aria-label={`Message ${index + 1} title`}
              value={message.title}
              placeholder="Message title (optional)"
              onChange={(event) =>
                setMessages((items) => changeItem(items, index, { title: event.target.value }))
              }
              className="min-w-0 flex-1 bg-transparent text-sm font-bold text-[#202420] outline-none placeholder:font-normal placeholder:text-[#9AA39C]"
            />
            {messages.length > 1 && (
              <button
                type="button"
                aria-label={`Remove message ${index + 1}`}
                onClick={() => setMessages((items) => removeItem(items, index))}
                className="rounded-full border border-[#DDE3DD] bg-white p-1 text-[#657069] hover:text-[#B42318]"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <LabeledTextarea
              label="Incoming Prompt Message (Italian)"
              value={message.prompt}
              onChange={(event) =>
                setMessages((items) => changeItem(items, index, { prompt: event.target.value }))
              }
            />
            <LabeledTextarea
              label="Expected Reply / Answer Key"
              hint={`${countWords(message.modelAnswer)} words`}
              value={message.modelAnswer}
              onChange={(event) =>
                setMessages((items) => changeItem(items, index, { modelAnswer: event.target.value }))
              }
            />
          </div>
        </div>
      ))}

      <AddButton
        label={`Add Incoming Message (Max ${MAX_MESSAGES})`}
        disabled={messages.length >= MAX_MESSAGES}
        onClick={() => setMessages((items) => [...items, newMessage()])}
      />
    </SectionCard>
  );
};

export default WritingMessagesPart;
