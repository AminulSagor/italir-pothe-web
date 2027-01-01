"use client";

import { Info } from "lucide-react";

import type { FormBlock as FormBlockConfig } from "@/types/play-and-learn/question-editor.type";

import { useQuestionForm } from "../../_hooks/use-question-form";
import AudioField from "./blocks/audio-field";
import ChipsBlock from "./blocks/chips-block";
import ChoicesBlock from "./blocks/choices-block";
import ImageField from "./blocks/image-field";
import { ClipsBlock, ScenesBlock } from "./blocks/media-group-blocks";
import { SelectBlock, SpeedBlock, ToggleBlock } from "./blocks/option-blocks";
import QuestionsBlock from "./blocks/questions-block";
import SequenceBlock from "./blocks/sequence-block";
import SynonymsBlock from "./blocks/synonyms-block";
import TextBlock, { NumberBlock } from "./blocks/text-block";
import TextsBlock from "./blocks/texts-block";
import { PairsBlock, WordPickBlock, WordsBlock, WordTilesBlock } from "./blocks/word-blocks";

const MediaBlock = ({ block }: { block: Extract<FormBlockConfig, { kind: "audio" | "image" }> }) => {
  const { content, setField } = useQuestionForm();
  const Field = block.kind === "audio" ? AudioField : ImageField;

  return (
    <Field
      fileId={(content[block.name] as string | null) ?? null}
      label={block.label}
      onChange={(fileId) => setField(block.name, () => fileId)}
    />
  );
};

const FormBlock = ({ block }: { block: FormBlockConfig }) => {
  switch (block.kind) {
    case "audio":
    case "image":
      return <MediaBlock block={block} />;
    case "text":
    case "textarea":
      return <TextBlock block={block} />;
    case "number":
      return <NumberBlock block={block} />;
    case "select":
      return <SelectBlock block={block} />;
    case "speed":
      return <SpeedBlock block={block} />;
    case "toggle":
      return <ToggleBlock block={block} />;
    case "row":
      return (
        <div className="grid items-end gap-3 sm:grid-cols-2">
          {block.blocks.map((child, index) => (
            <FormBlock key={index} block={child} />
          ))}
        </div>
      );
    case "choices":
      return <ChoicesBlock block={block} />;
    case "texts":
      return <TextsBlock block={block} />;
    case "chips":
      return <ChipsBlock block={block} />;
    case "words":
      return <WordsBlock block={block} />;
    case "wordPick":
      return <WordPickBlock block={block} />;
    case "pairs":
      return <PairsBlock block={block} />;
    case "wordTiles":
      return <WordTilesBlock block={block} />;
    case "sequence":
      return <SequenceBlock block={block} />;
    case "clips":
      return <ClipsBlock block={block} />;
    case "scenes":
      return <ScenesBlock block={block} />;
    case "questions":
      return <QuestionsBlock block={block} />;
    case "synonyms":
      return <SynonymsBlock block={block} />;
    case "note":
      return (
        <p
          className={`flex gap-2 rounded-xl border p-3 text-[11px] ${
            block.tone === "orange"
              ? "border-[#FFB870] bg-[#FFE7D2] text-[#6B3D00]"
              : "border-[#ADF683] bg-[#EAFCE0] text-[#1E4F00]"
          }`}
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {block.text}
        </p>
      );
  }
};

export default FormBlock;
