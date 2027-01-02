"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CirclePlus, FileText, Highlighter, SquarePlus, Trash2, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { ClozeContent } from "@/types/cils-exam/question-set.type";

import { removeItem, useSetForm } from "../../../_hooks/use-set-form";
import {
  addMark,
  readBlanks,
  readMarks,
  readSelection,
  readSentence,
  removeMark,
  setMarkWord,
  type ClozeMark,
  type TextRange,
} from "../../../_utils/cloze.util";
import { countLabel } from "../../../_utils/skill-bank.util";
import SectionCard from "../shared/section-card";

const MAX_BLANKS = 20;
const MAX_DISTRACTORS = 12;

/** The passage as the student sees it, with the answers filled in. */
const PassagePreview = ({ passage }: { passage: string }) => {
  const marks = readMarks(passage);
  const blanks = marks.filter(({ kind }) => kind === "blank");

  return (
    <p className="whitespace-pre-wrap rounded-xl border border-[#DDE3DD] bg-white px-3 py-3 text-sm leading-8 text-[#202420]">
      {marks.map((mark, index) => (
        <span key={mark.start}>
          {passage.slice(marks[index - 1]?.end ?? 0, mark.start)}
          <span
            className={`mx-0.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-bold ${
              mark.kind === "blank" ? "bg-[#C8F5A0] text-[#2E5A12]" : "bg-[#EEF0EE] text-[#4B5563]"
            }`}
          >
            ({mark.kind === "blank" ? blanks.indexOf(mark) + 1 : 0}) {mark.word}
          </span>
        </span>
      ))}
      {passage.slice(marks.at(-1)?.end ?? 0)}
    </p>
  );
};

const ReadingClozePart = () => {
  const { content, update } = useSetForm<ClozeContent>();
  const [selection, setSelection] = useState<TextRange | null>(null);
  const { passage, distractors } = content;
  const blanks = readBlanks(passage);
  const example = readMarks(passage).find(({ kind }) => kind === "example");
  const selectedText = selection ? passage.slice(selection.start, selection.end).trim() : "";

  const setPassage = (value: string) => update((current) => ({ ...current, passage: value }));

  const setDistractors = (change: (words: string[]) => string[]) =>
    update((current) => ({ ...current, distractors: change(current.distractors) }));

  const createMark = (kind: ClozeMark["kind"]) => {
    const range = selection && readSelection(passage, selection);

    if (!range) {
      toast.error("Select a word of the passage that is not a blank yet.");
      return;
    }
    if (kind === "blank" && blanks.length >= MAX_BLANKS) {
      toast.error(`A passage can have at most ${MAX_BLANKS} blanks.`);
      return;
    }
    setPassage(addMark(passage, range, kind));
    setSelection(null);
  };

  return (
    <SectionCard
      icon={FileText}
      title="Part 1: Cloze Passage & Word Bank"
      badge={`${countLabel(blanks.length, "blank")} · ${countLabel(distractors.length, "distractor")}`}
      subtitle="Configure the Italian passage with example slot (0) and numbered blank items."
    >
      <div className="space-y-4 rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
        <LabeledField
          label="Passage Title"
          value={content.passageTitle}
          onChange={(event) => update((current) => ({ ...current, passageTitle: event.target.value }))}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DDE3DD] bg-white px-4 py-2.5">
          <p className="flex min-w-0 items-center gap-2 text-xs font-bold text-[#202420]">
            <Highlighter className="h-4 w-4 shrink-0 text-[#2E5A12]" />
            Highlight a word in the passage:
            {selectedText && (
              <span className="max-w-[200px] truncate rounded-full bg-[#FDE2CC] px-2.5 py-0.5 text-[#8A4B08]">
                {selectedText}
              </span>
            )}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!selectedText}
              onClick={() => setSelection(null)}
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[#EEF0EE] px-3 text-xs font-bold disabled:opacity-50"
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </button>
            <button
              type="button"
              disabled={!selectedText}
              onClick={() => createMark("example")}
              className="inline-flex h-8 items-center rounded-full border border-[#DDE3DD] px-3 text-xs font-bold hover:bg-[#F4F7F4] disabled:opacity-50"
            >
              Set as Example (0)
            </button>
            <button
              type="button"
              disabled={!selectedText}
              onClick={() => createMark("blank")}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#2E5A12] px-4 text-xs font-bold text-white hover:bg-[#244A0D] disabled:opacity-50"
            >
              <SquarePlus className="h-3.5 w-3.5" />
              Create Blank
            </button>
          </div>
        </div>

        <LabeledTextarea
          label="Italian Passage"
          hint="Blanks are in [brackets], the example is in {braces}"
          rows={7}
          value={passage}
          placeholder="Write or paste the whole passage here. Then select a word and press Create Blank."
          onChange={(event) => setPassage(event.target.value)}
          onSelect={({ currentTarget }) => {
            const { selectionStart, selectionEnd } = currentTarget;

            setSelection(selectionStart < selectionEnd ? { start: selectionStart, end: selectionEnd } : null);
          }}
        />

        {passage.trim() && (
          <div>
            <p className="mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
              Preview
              {example && (
                <span className="flex items-center gap-1.5">
                  <ToneBadge tone="gray">Example (0): {example.word}</ToneBadge>
                  <button
                    type="button"
                    aria-label="Remove example"
                    onClick={() => setPassage(removeMark(passage, example))}
                    className="rounded-full p-1 text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              )}
            </p>
            <PassagePreview passage={passage} />
          </div>
        )}
      </div>

      {blanks.length > 0 && (
        <div>
          <p className="text-sm font-bold text-[#202420]">Graded Blank Items (1–{blanks.length})</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {blanks.map((blank, index) => {
              const sentence = readSentence(passage, blank);

              return (
                <div key={index} className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#C8F5A0] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#2E5A12]">
                      Blank {index + 1}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove blank ${index + 1}`}
                      onClick={() => setPassage(removeMark(passage, blank))}
                      className="rounded-full p-1.5 text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[#3A433C]">
                    “{sentence.before}
                    <span className="font-bold text-[#202420]">({index + 1}) ____</span>
                    {sentence.after}”
                  </p>
                  <LabeledField
                    wrapperClassName="mt-2"
                    label="Correct Answer Word"
                    value={blank.word}
                    onChange={(event) => setPassage(setMarkWord(passage, blank, event.target.value))}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <p className="text-sm font-bold text-[#202420]">Distractor Words (Unused in Passage)</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {distractors.map((word, index) => (
            <div key={index} className="rounded-2xl border border-[#F3D3B5] bg-[#FDF3EA] p-3">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-[#B45309]">
                Distractor {index + 1}
                <button
                  type="button"
                  aria-label={`Remove distractor ${index + 1}`}
                  onClick={() => setDistractors((words) => removeItem(words, index))}
                  className="rounded-full p-1 hover:bg-white"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
              <input
                aria-label={`Distractor ${index + 1}`}
                value={word}
                onChange={(event) =>
                  setDistractors((words) =>
                    words.map((current, position) => (position === index ? event.target.value : current)),
                  )
                }
                className="mt-2 w-full rounded-lg border border-[#F3D3B5] bg-white px-2.5 py-1.5 text-sm outline-none focus:border-[#B45309]"
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          disabled={distractors.length >= MAX_DISTRACTORS}
          onClick={() => setDistractors((words) => [...words, ""])}
          className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#DDE3DD] px-4 text-xs font-bold hover:bg-[#F4F7F4] disabled:opacity-50"
        >
          <CirclePlus className="h-3.5 w-3.5" />
          Add Distractor
        </button>
      </div>
    </SectionCard>
  );
};

export default ReadingClozePart;
