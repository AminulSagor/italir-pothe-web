"use client";

import type { DynamicText, FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useQuestionForm } from "../../../_hooks/use-question-form";
import { readText } from "../../../_utils/question-text.util";
import BlockLabel from "./block-label";
import { INPUT_CLASSES } from "./field-styles";

type TextFieldBlock = Extract<FormBlock, { kind: "text" | "textarea" }>;
type NumberFieldBlock = Extract<FormBlock, { kind: "number" }>;

const TextBlock = ({ block }: { block: TextFieldBlock }) => {
  const { content, setField } = useQuestionForm();
  const hint: DynamicText | undefined = block.hint;
  const field = {
    value: readText(content, block.name),
    maxLength: block.max,
    placeholder: block.placeholder,
  };

  return (
    <label className="block space-y-1.5">
      <BlockLabel label={block.label} hint={typeof hint === "function" ? hint(content) : hint} />
      {block.description && <span className="block text-[11px] text-[#41493B]">{block.description}</span>}
      {block.kind === "text" ? (
        <input
          {...field}
          onChange={({ target: { value } }) => setField(block.name, () => value)}
          className={`${INPUT_CLASSES} h-10`}
        />
      ) : (
        <textarea
          {...field}
          rows={block.rows ?? 3}
          onChange={({ target: { value } }) => setField(block.name, () => value)}
          className={`${INPUT_CLASSES} resize-y py-2.5`}
        />
      )}
    </label>
  );
};

export const NumberBlock = ({ block }: { block: NumberFieldBlock }) => {
  const { content, setField } = useQuestionForm();
  const value = content[block.name];

  return (
    <label className="block space-y-1.5">
      <BlockLabel label={block.label} />
      <input
        type="number"
        min={block.min}
        max={block.max}
        step={1}
        value={typeof value === "number" ? value : ""}
        onChange={({ target: { value } }) =>
          setField(block.name, () => (value === "" ? null : Number(value)))
        }
        className={`${INPUT_CLASSES} h-10`}
      />
    </label>
  );
};

export default TextBlock;
