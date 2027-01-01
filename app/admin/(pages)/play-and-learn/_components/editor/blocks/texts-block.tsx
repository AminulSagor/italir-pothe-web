"use client";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField } from "../../../_hooks/use-question-form";
import BlockLabel from "./block-label";
import { INPUT_CLASSES } from "./field-styles";

interface TextsBlockProps {
  block: Extract<FormBlock, { kind: "texts" }>;
}

const TextsBlock = ({ block }: TextsBlockProps) => {
  const { items, setItems } = useListField<string>(block.name);

  return (
    <div className="space-y-1.5">
      <BlockLabel label={block.label} hint={block.hint} />
      <div className={block.inline ? "grid gap-2 sm:grid-cols-3" : "space-y-2"}>
        {block.placeholders.map((placeholder, index) => (
          <input
            key={index}
            aria-label={`${block.label} ${index + 1}`}
            value={items[index] ?? ""}
            maxLength={block.max}
            placeholder={placeholder}
            onChange={({ target: { value } }) =>
              // A saved draft can hold fewer texts than there are boxes.
              setItems((current) =>
                block.placeholders.map((_, position) =>
                  position === index ? value : (current[position] ?? ""),
                ),
              )
            }
            className={`${INPUT_CLASSES} h-10`}
          />
        ))}
      </div>
    </div>
  );
};

export default TextsBlock;
