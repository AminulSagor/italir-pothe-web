"use client";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField, useQuestionForm } from "../../../_hooks/use-question-form";
import { readText, splitWords } from "../../../_utils/question-text.util";
import BlockLabel from "./block-label";
import { ROW_INPUT_CLASSES } from "./field-styles";

type BlockOf<Kind extends FormBlock["kind"]> = Extract<FormBlock, { kind: Kind }>;

const TOKEN_CLASSES = "rounded-full border border-b-[3px] px-3 py-1 text-xs font-bold";

const EmptyWords = () => <span className="text-xs text-[#8B9484]">Write the sentence above first.</span>;

export const WordsBlock = ({ block }: { block: BlockOf<"words"> }) => {
  const { content } = useQuestionForm();
  const words = splitWords(readText(content, block.of));

  return (
    <div className="space-y-2">
      <BlockLabel
        label={block.label}
        hint={block.hint && <span className="font-normal normal-case text-[#41493B]">{block.hint}</span>}
      />
      <div className="flex flex-wrap gap-2 rounded-xl border border-[#C1C9B6] bg-[#F3F4F3] p-3">
        {words.map((word, index) => (
          <span key={index} className={`${TOKEN_CLASSES} border-[#C1C9B6] bg-white text-[#1A1C1C]`}>
            {word}
          </span>
        ))}
        {words.length === 0 && <EmptyWords />}
      </div>
    </div>
  );
};

export const WordPickBlock = ({ block }: { block: BlockOf<"wordPick"> }) => {
  const { content, setField } = useQuestionForm();
  const words = splitWords(readText(content, block.of));

  return (
    <div className="space-y-2">
      <BlockLabel label={block.label} />
      <div className="flex flex-wrap gap-2 rounded-xl border border-[#C1C9B6] bg-[#F3F4F3] p-3">
        {words.map((word, index) => {
          const isMarked = content[block.name] === index;

          return (
            <button
              key={index}
              type="button"
              aria-pressed={isMarked}
              onClick={() => setField(block.name, () => index)}
              className={`${TOKEN_CLASSES} ${
                isMarked
                  ? "border-[#B42318] bg-[#FDE2E0] text-[#B42318]"
                  : "border-[#C1C9B6] bg-white text-[#1A1C1C] hover:border-[#1E4F00]"
              }`}
            >
              {word}
            </button>
          );
        })}
        {words.length === 0 && <EmptyWords />}
      </div>
    </div>
  );
};

interface TranslatedText {
  italian: string;
  english: string;
}

const TranslatedInputs = ({
  item,
  max,
  name,
  onChange,
}: {
  item: TranslatedText;
  max: number;
  name: string;
  onChange: (patch: Partial<TranslatedText>) => void;
}) => (
  <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
    <input
      aria-label={`${name} in Italian`}
      value={item.italian}
      maxLength={max}
      placeholder="Italian"
      onChange={({ target: { value } }) => onChange({ italian: value })}
      className={ROW_INPUT_CLASSES}
    />
    <input
      aria-label={`${name} in English`}
      value={item.english}
      maxLength={max}
      placeholder="English"
      onChange={({ target: { value } }) => onChange({ english: value })}
      className={ROW_INPUT_CLASSES}
    />
  </div>
);

export const PairsBlock = ({ block }: { block: BlockOf<"pairs"> }) => {
  const { items, updateItem } = useListField<TranslatedText>(block.name);

  return (
    <div className="space-y-2">
      {items.map((pair, index) => (
        <div key={index} className="flex items-center gap-2 rounded-xl border border-[#C1C9B6] bg-[#F3F4F3] p-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E4F00] text-[11px] font-bold text-white">
            {index + 1}
          </span>
          <TranslatedInputs
            item={pair}
            max={120}
            name={`Pair ${index + 1}`}
            onChange={(patch) => updateItem(index, (current) => ({ ...current, ...patch }))}
          />
        </div>
      ))}
    </div>
  );
};

export const WordTilesBlock = ({ block }: { block: BlockOf<"wordTiles"> }) => {
  const { items, updateItem } = useListField<TranslatedText>(block.name);

  return (
    <div className="space-y-2">
      {items.map((word, index) => (
        <div key={index} className="space-y-1.5 rounded-xl border border-[#C1C9B6] bg-[#F3F4F3] p-2">
          <p className="text-[11px] font-bold uppercase text-[#1E4F00]">Word Tile {index + 1}</p>
          <TranslatedInputs
            item={word}
            max={60}
            name={`Word ${index + 1}`}
            onChange={(patch) => updateItem(index, (current) => ({ ...current, ...patch }))}
          />
        </div>
      ))}
    </div>
  );
};
