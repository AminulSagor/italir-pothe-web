"use client";

import { CirclePlus, FileText, Trash2 } from "lucide-react";

import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { ClozeBlank } from "@/types/cils-exam/editor.type";

import SectionCard from "../shared/section-card";

interface ReadingClozePartProps {
  passageTitle: string;
  passage: string;
  blanks: ClozeBlank[];
  distractors: string[];
  onTitleChange: (value: string) => void;
  onPassageChange: (value: string) => void;
  onBlankChange: (id: string, patch: Partial<ClozeBlank>) => void;
  onDistractorChange: (index: number, value: string) => void;
  onDistractorRemove: (index: number) => void;
  onDistractorAdd: () => void;
}

const ReadingClozePart = ({
  passageTitle,
  passage,
  blanks,
  distractors,
  onTitleChange,
  onPassageChange,
  onBlankChange,
  onDistractorChange,
  onDistractorRemove,
  onDistractorAdd,
}: ReadingClozePartProps) => {
  return (
    <SectionCard
      icon={FileText}
      title="Part 1: Cloze Passage & Word Bank"
      badge={`${blanks.length} blanks · ${distractors.length} distractors`}
      subtitle="Configure the Italian passage with example slot (0) and numbered blank items."
      meta={`${(blanks.length * 2).toFixed(1)} pts total`}
    >
      <LabeledField
        label="Passage Title"
        value={passageTitle}
        onChange={(event) => onTitleChange(event.target.value)}
      />
      <LabeledTextarea
        label="Italian Passage"
        hint="Use (1) ____ to mark each blank"
        rows={6}
        value={passage}
        onChange={(event) => onPassageChange(event.target.value)}
      />

      <div className="grid gap-3 md:grid-cols-2">
        {blanks.map((blank, index) => (
          <div key={blank.id} className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#C8F5A0] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#2E5A12]">
                Blank {index + 1}
              </span>
              <span className="text-[10px] font-bold text-[#3F7A12]">2.0 pts · Verified</span>
            </div>
            <p className="mt-2 text-xs italic text-[#3A433C]">“{blank.sentence}”</p>
            <LabeledField
              wrapperClassName="mt-2"
              label="Correct Answer Word"
              value={blank.answer}
              onChange={(event) => onBlankChange(blank.id, { answer: event.target.value })}
            />
          </div>
        ))}
      </div>

      <div>
        <p className="text-sm font-bold text-[#202420]">Distractor Words (Unused in Passage)</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {distractors.map((word, index) => (
            <div key={`distractor-${index}`} className="rounded-2xl border border-[#F3D3B5] bg-[#FDF3EA] p-3">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-[#B45309]">
                Distractor {index + 1}
                <button
                  type="button"
                  aria-label={`Remove distractor ${index + 1}`}
                  onClick={() => onDistractorRemove(index)}
                  className="rounded-full p-1 hover:bg-white"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
              <input
                value={word}
                onChange={(event) => onDistractorChange(index, event.target.value)}
                className="mt-2 w-full rounded-lg border border-[#F3D3B5] bg-white px-2.5 py-1.5 text-sm outline-none"
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={onDistractorAdd}
          className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#DDE3DD] px-4 text-xs font-bold hover:bg-[#F4F7F4]"
        >
          <CirclePlus className="h-3.5 w-3.5" />
          Add Distractor
        </button>
      </div>
    </SectionCard>
  );
};

export default ReadingClozePart;
