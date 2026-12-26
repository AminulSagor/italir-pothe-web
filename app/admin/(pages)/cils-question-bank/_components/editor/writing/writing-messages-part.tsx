"use client";

import { ClipboardList, Mail, Ruler, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import type { ShortMessage } from "@/types/cils-exam/editor.type";

import SectionCard from "../shared/section-card";

interface WritingMessagesPartProps {
  minWords: number;
  maxWords: number;
  rubric: string;
  messages: ShortMessage[];
  onLimitsChange: (min: number, max: number) => void;
  onRubricChange: (value: string) => void;
  onMessageChange: (id: string, patch: Partial<ShortMessage>) => void;
  onMessageRemove: (id: string) => void;
}

const WritingMessagesPart = ({
  minWords,
  maxWords,
  rubric,
  messages,
  onLimitsChange,
  onRubricChange,
  onMessageChange,
  onMessageRemove,
}: WritingMessagesPartProps) => {
  const totalPoints = messages.reduce((sum, message) => sum + message.points, 0);

  return (
    <SectionCard
      icon={Mail}
      title="Part 2: Short Message Replies (Up to 3 Messages)"
      badge={`${messages.length} / 3 messages`}
      subtitle="Input each incoming Italian message, expected reply key, and per-reply word count limits."
      meta={`${totalPoints.toFixed(1)} pts total · ${minWords}–${maxWords} words / reply`}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
          <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
            <Ruler className="h-4 w-4 text-[#2E5A12]" />
            Word Count Constraints (Per Reply)
          </p>
          <ToneBadge tone="lime" className="mt-2">
            {minWords}–{maxWords} words
          </ToneBadge>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <LabeledField
              label="Min Words / Reply"
              type="number"
              suffix="words"
              value={minWords}
              onChange={(event) => onLimitsChange(Number(event.target.value) || 0, maxWords)}
            />
            <LabeledField
              label="Max Words / Reply"
              type="number"
              suffix="words"
              value={maxWords}
              onChange={(event) => onLimitsChange(minWords, Number(event.target.value) || 0)}
            />
          </div>
        </div>
        <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
          <p className="flex items-center justify-between gap-2 text-sm font-bold text-[#202420]">
            <span className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-[#2E5A12]" />
              Scoring Rubric & Assessment Criteria
            </span>
            <ToneBadge tone="lime">{totalPoints.toFixed(1)} pts total</ToneBadge>
          </p>
          <textarea
            rows={5}
            value={rubric}
            onChange={(event) => onRubricChange(event.target.value)}
            className="mt-3 w-full resize-y rounded-xl border border-[#DDE3DD] bg-white px-3 py-2 text-xs outline-none focus:border-[#2E5A12]"
          />
        </div>
      </div>

      {messages.map((message, index) => (
        <div key={message.id} className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
              <ToneBadge tone="lime">Message {index + 1}</ToneBadge>
              {message.title}
            </p>
            <span className="flex items-center gap-2 text-xs font-bold text-[#3F7A12]">
              {message.points.toFixed(1)} pts
              {index === messages.length - 1 && messages.length > 1 && (
                <button
                  type="button"
                  aria-label={`Remove message ${index + 1}`}
                  onClick={() => onMessageRemove(message.id)}
                  className="rounded-full border border-[#DDE3DD] bg-white p-1 text-[#657069] hover:text-[#B42318]"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </span>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <label className="block">
              <span className="text-[10px] font-bold uppercase text-[#3A433C]">
                Incoming Prompt Message (Italian)
              </span>
              <textarea
                rows={3}
                value={message.prompt}
                onChange={(event) => onMessageChange(message.id, { prompt: event.target.value })}
                className="mt-1 w-full resize-none rounded-xl border border-[#DDE3DD] bg-white px-3 py-2 text-xs outline-none focus:border-[#2E5A12]"
              />
            </label>
            <label className="block">
              <span className="flex justify-between text-[10px] font-bold uppercase text-[#3A433C]">
                Expected Reply / Answer Key
                <span className="text-[#3F7A12]">
                  {message.answer.trim().split(/\s+/).filter(Boolean).length} words
                </span>
              </span>
              <textarea
                rows={3}
                value={message.answer}
                onChange={(event) => onMessageChange(message.id, { answer: event.target.value })}
                className="mt-1 w-full resize-none rounded-xl border border-[#DDE3DD] bg-white px-3 py-2 text-xs outline-none focus:border-[#2E5A12]"
              />
            </label>
          </div>
        </div>
      ))}
    </SectionCard>
  );
};

export default WritingMessagesPart;
