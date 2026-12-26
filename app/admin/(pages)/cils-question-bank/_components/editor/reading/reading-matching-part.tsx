"use client";

import { CirclePlus, Shuffle, Trash2 } from "lucide-react";

import type { MatchingContinuation, MatchingText } from "@/types/cils-exam/editor.type";

import SectionCard from "../shared/section-card";

interface ReadingMatchingPartProps {
  texts: MatchingText[];
  continuations: MatchingContinuation[];
  onTextChange: (id: string, patch: Partial<MatchingText>) => void;
  onTextRemove: (id: string) => void;
  onTextAdd: () => void;
}

const ReadingMatchingPart = ({
  texts,
  continuations,
  onTextChange,
  onTextRemove,
  onTextAdd,
}: ReadingMatchingPartProps) => {
  return (
    <SectionCard
      icon={Shuffle}
      title="Part 2: Text Matching"
      badge={`${texts.length} notices · A–H keys`}
      subtitle="Match each Italian notice to the correct continuation sentence."
      meta={`${(texts.length * 2).toFixed(1)} pts total`}
    >
      <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
        <p className="text-[11px] font-bold uppercase text-[#3A433C]">Continuation Bank</p>
        <div className="mt-2 grid gap-1.5 md:grid-cols-2">
          {continuations.map((item) => (
            <p key={item.key} className="text-xs text-[#202420]">
              <span className="mr-1.5 font-bold text-[#2E5A12]">{item.key}.</span>
              {item.text}
            </p>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {texts.map((text, index) => (
          <div key={text.id} className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#C8F5A0] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#2E5A12]">
                Text {index + 1}
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#3F7A12]">
                2.0 pts · Key {text.key}
                <button
                  type="button"
                  aria-label={`Remove text ${index + 1}`}
                  onClick={() => onTextRemove(text.id)}
                  className="rounded-full p-1 text-[#657069] hover:bg-[#FDE2E0] hover:text-[#B42318]"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </span>
            </div>
            <p className="mt-3 text-[10px] font-bold uppercase text-[#3A433C]">Italian Notice / Prompt</p>
            <textarea
              rows={2}
              value={text.prompt}
              onChange={(event) => onTextChange(text.id, { prompt: event.target.value })}
              className="mt-1 w-full resize-none rounded-xl border border-[#DDE3DD] bg-white px-3 py-2 text-sm outline-none focus:border-[#2E5A12]"
            />
            <p className="mt-2 text-[10px] font-bold uppercase text-[#3A433C]">Matched Continuation Key</p>
            <select
              value={text.key}
              onChange={(event) => onTextChange(text.id, { key: event.target.value })}
              className="mt-1 w-full rounded-xl border border-[#7CC94A] bg-[#E3F6D5] px-3 py-2 text-xs font-semibold text-[#2E5A12] outline-none"
            >
              {continuations.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.key} · {item.text}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onTextAdd}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#B9C9AE] bg-[#F7F9F6] px-5 text-xs font-bold hover:bg-[#EEF3EA]"
        >
          <CirclePlus className="h-4 w-4" />
          Add Text Item
        </button>
      </div>
    </SectionCard>
  );
};

export default ReadingMatchingPart;
