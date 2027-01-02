"use client";

import { Bookmark, Plus, Shuffle, Trash2 } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import type { MatchingContent } from "@/types/cils-exam/question-set.type";

import { changeItem, removeItem, useSetForm } from "../../../_hooks/use-set-form";
import { toLetter } from "../../../_utils/set-problem.util";
import { countLabel } from "../../../_utils/skill-bank.util";
import AddButton from "../shared/add-button";
import SectionCard from "../shared/section-card";

const MAX_TEXTS = 20;
const MAX_CONTINUATIONS = 26;

/** Later letters move one place forward, so the keys must move too. */
const removeContinuation = (content: MatchingContent, index: number): MatchingContent => {
  const removed = toLetter(index);

  return {
    continuations: removeItem(content.continuations, index),
    texts: content.texts.map((text) => {
      if (text.key === removed) return { ...text, key: "" };
      return text.key > removed ? { ...text, key: toLetter(text.key.charCodeAt(0) - 66) } : text;
    }),
  };
};

const ReadingMatchingPart = () => {
  const { content, update } = useSetForm<MatchingContent>();
  const { continuations, texts } = content;
  const usedKeys = texts.map((text) => text.key);
  const distractors = continuations.map((_, index) => toLetter(index)).filter((key) => !usedKeys.includes(key));
  const lastKey = toLetter(Math.max(continuations.length - 1, 0));

  const setTexts = (change: (items: MatchingContent["texts"]) => MatchingContent["texts"]) =>
    update((current) => ({ ...current, texts: change(current.texts) }));

  return (
    <SectionCard
      icon={Shuffle}
      title={`Part 2: Text Matching (1–${texts.length} to A–${lastKey})`}
      badge={`${countLabel(texts.length, "text")} · ${countLabel(distractors.length, "distractor")}`}
      subtitle="Configure the reference continuations and map each Italian notice to its correct continuation."
    >
      <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-[#202420]">Reference Continuations (Frasi A–{lastKey})</p>
          {distractors.length > 0 && (
            <ToneBadge tone="orange">
              {countLabel(distractors.length, "distractor")} ({distractors.join(", ")})
            </ToneBadge>
          )}
        </div>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {continuations.map((text, index) => {
            const key = toLetter(index);
            const isDistractor = !usedKeys.includes(key);

            return (
              <div
                key={key}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                  isDistractor ? "border-[#F3D3B5] bg-[#FDF3EA]" : "border-[#DDE3DD] bg-white"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    isDistractor ? "bg-[#FDE2CC] text-[#B45309]" : "bg-[#C8F5A0] text-[#2E5A12]"
                  }`}
                >
                  {key}
                </span>
                <input
                  aria-label={`Continuation ${key}`}
                  value={text}
                  placeholder={`Type continuation ${key}...`}
                  onChange={(event) =>
                    update((current) => ({
                      ...current,
                      continuations: current.continuations.map((item, position) =>
                        position === index ? event.target.value : item,
                      ),
                    }))
                  }
                  className="w-full min-w-0 bg-transparent text-xs text-[#202420] outline-none"
                />
                {isDistractor && (
                  <span title="Distractor: no text uses it" className="shrink-0 text-[#B45309]">
                    <Bookmark className="h-3.5 w-3.5 fill-current" />
                  </span>
                )}
                <button
                  type="button"
                  aria-label={`Remove continuation ${key}`}
                  onClick={() => update((current) => removeContinuation(current, index))}
                  className="shrink-0 rounded-full p-1 text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            disabled={continuations.length >= MAX_CONTINUATIONS}
            onClick={() => update((current) => ({ ...current, continuations: [...current.continuations, ""] }))}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#DDE3DD] bg-white px-4 text-xs font-bold hover:bg-[#F4F7F4] disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" />
            Add New Option
          </button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {texts.map((text, index) => (
          <div key={index} className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#C8F5A0] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#2E5A12]">
                Text {index + 1}
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#3F7A12]">
                {text.key && `Key ${text.key}`}
                <button
                  type="button"
                  aria-label={`Remove text ${index + 1}`}
                  onClick={() => setTexts((items) => removeItem(items, index))}
                  className="rounded-full p-1 text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </span>
            </div>
            <label className="mt-3 block">
              <span className="text-[10px] font-bold uppercase text-[#3A433C]">Italian Notice / Prompt</span>
              <textarea
                rows={2}
                value={text.prompt}
                onChange={(event) => setTexts((items) => changeItem(items, index, { prompt: event.target.value }))}
                className="mt-1 w-full resize-y rounded-xl border border-[#DDE3DD] bg-white px-3 py-2 text-sm outline-none focus:border-[#2E5A12]"
              />
            </label>
            <label className="mt-2 block">
              <span className="text-[10px] font-bold uppercase text-[#3A433C]">Matched Continuation Key</span>
              <select
                value={text.key}
                onChange={(event) => setTexts((items) => changeItem(items, index, { key: event.target.value }))}
                className={`mt-1 w-full rounded-xl border px-3 py-2 text-xs font-semibold outline-none ${
                  text.key ? "border-[#7CC94A] bg-[#E3F6D5] text-[#2E5A12]" : "border-[#DDE3DD] bg-white text-[#657069]"
                }`}
              >
                <option value="">Choose the continuation...</option>
                {continuations.map((continuation, position) => {
                  const key = toLetter(position);

                  return (
                    <option key={key} value={key} disabled={key !== text.key && usedKeys.includes(key)}>
                      {key} · {continuation}
                    </option>
                  );
                })}
              </select>
            </label>
          </div>
        ))}
      </div>

      <AddButton
        label="Add Text Item"
        disabled={texts.length >= MAX_TEXTS}
        onClick={() => setTexts((items) => [...items, { prompt: "", key: "" }])}
      />
    </SectionCard>
  );
};

export default ReadingMatchingPart;
