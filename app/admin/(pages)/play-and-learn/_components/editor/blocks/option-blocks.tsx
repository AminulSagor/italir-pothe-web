"use client";

import { Check, ChevronDown } from "lucide-react";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useQuestionForm } from "../../../_hooks/use-question-form";
import BlockLabel from "./block-label";
import { getRowClasses, INPUT_CLASSES } from "./field-styles";

type BlockOf<Kind extends FormBlock["kind"]> = Extract<FormBlock, { kind: Kind }>;

export const SelectBlock = ({ block }: { block: BlockOf<"select"> }) => {
  const { content, setField } = useQuestionForm();
  const value = content[block.name] as string | number;
  const isListed = block.options.some((option) => option.value === value);

  return (
    <label className="block space-y-1.5">
      <BlockLabel label={block.label} />
      <span className="relative block">
        <select
          value={String(value)}
          onChange={({ target: { value } }) =>
            setField(
              block.name,
              (current) => block.options.find((option) => String(option.value) === value)?.value ?? current,
            )
          }
          className={`${INPUT_CLASSES} h-10 appearance-none pr-9`}
        >
          {!isListed && <option value={String(value)}>{value}</option>}
          {block.options.map((option) => (
            <option key={option.value} value={String(option.value)}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-[#41493B]" />
      </span>
    </label>
  );
};

export const SpeedBlock = ({ block }: { block: BlockOf<"speed"> }) => {
  const { content, setField } = useQuestionForm();

  return (
    <div className="space-y-1.5">
      <BlockLabel label={block.label} />
      <div role="radiogroup" aria-label={block.label} className="grid grid-cols-2 gap-2">
        {block.options.map((option) => {
          const isActive = content[block.name] === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => setField(block.name, () => option.value)}
              className={`flex h-10 items-center gap-2 rounded-xl px-3 text-xs font-bold text-[#1A1C1C] ${getRowClasses(isActive)}`}
            >
              <span
                className={`h-4 w-4 shrink-0 rounded-full ${
                  isActive ? "border-4 border-[#1E4F00] bg-white" : "border-2 border-[#C1C9B6] bg-white"
                }`}
              />
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const ToggleBlock = ({ block }: { block: BlockOf<"toggle"> }) => {
  const { content, setField } = useQuestionForm();
  const isOn = content[block.name] === true;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      onClick={() => setField(block.name, () => !isOn)}
      className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#C1C9B6] bg-[#F3F4F3] p-3 text-left"
    >
      <span>
        <span className="block text-xs font-bold text-[#1A1C1C]">{block.label}</span>
        <span className="block text-[11px] text-[#41493B]">{block.description}</span>
      </span>
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          isOn ? "bg-[#1E4F00] text-white" : "border-2 border-[#C1C9B6] bg-white"
        }`}
      >
        {isOn && <Check className="h-3 w-3" />}
      </span>
    </button>
  );
};
