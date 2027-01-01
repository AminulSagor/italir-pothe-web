"use client";

import type { FormBlock } from "@/types/play-and-learn/question-editor.type";

import { useListField, useQuestionForm } from "../../../_hooks/use-question-form";
import AudioField from "./audio-field";
import BlockLabel from "./block-label";
import CorrectRadio from "./correct-radio";
import { getRowClasses, ROW_INPUT_CLASSES } from "./field-styles";
import ImageField from "./image-field";

type BlockOf<Kind extends FormBlock["kind"]> = Extract<FormBlock, { kind: Kind }>;

interface Clip {
  audioFileId: string | null;
  text: string;
}

interface Scene {
  imageFileId: string | null;
  label: string;
  translation: string;
}

const HEADING_CLASSES = "flex items-center justify-between text-[11px] font-bold uppercase text-[#1E4F00]";

export const ClipsBlock = ({ block }: { block: BlockOf<"clips"> }) => {
  const { items, updateItem } = useListField<Clip>(block.name);

  return (
    <div className={`grid gap-3 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((clip, index) => (
        <div key={index} className={`space-y-2 rounded-3xl p-3 ${getRowClasses(clip.audioFileId !== null)}`}>
          <p className={HEADING_CLASSES}>
            <span>
              {block.itemLabel} {index + 1}
              {clip.audioFileId && " · Loaded"}
            </span>
            <span className="text-[#41493B]">Audio Zone {index + 1}</span>
          </p>
          <AudioField
            compact
            fileId={clip.audioFileId}
            label={`Drop audio for ${block.itemLabel} ${index + 1}`}
            onChange={(audioFileId) => updateItem(index, (current) => ({ ...current, audioFileId }))}
          />
          <label className="block space-y-1.5">
            <BlockLabel label={block.captionLabel} />
            <input
              value={clip.text}
              maxLength={block.max}
              placeholder={block.placeholder}
              onChange={({ target: { value } }) => updateItem(index, (current) => ({ ...current, text: value }))}
              className={ROW_INPUT_CLASSES}
            />
          </label>
        </div>
      ))}
    </div>
  );
};

export const ScenesBlock = ({ block }: { block: BlockOf<"scenes"> }) => {
  const { content, setField } = useQuestionForm();
  const { items, updateItem } = useListField<Scene>(block.name);

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((scene, index) => {
        const isCorrect = content.correctIndex === index;

        return (
          <div key={index} className={`space-y-2 rounded-3xl p-3 ${getRowClasses(isCorrect)}`}>
            <p className={HEADING_CLASSES}>
              <span>
                Scene {index + 1}
                {isCorrect && " · Correct"}
              </span>
              <CorrectRadio
                checked={isCorrect}
                label={`Mark scene ${index + 1} as correct`}
                onSelect={() => setField("correctIndex", () => index)}
              />
            </p>
            <ImageField
              compact
              fileId={scene.imageFileId}
              label={`Drop Scene ${index + 1} image or browse`}
              onChange={(imageFileId) => updateItem(index, (current) => ({ ...current, imageFileId }))}
            />
            <label className="block space-y-1.5">
              <BlockLabel label="Italian Label" />
              <input
                value={scene.label}
                maxLength={80}
                placeholder="e.g. Al bar"
                onChange={({ target: { value } }) => updateItem(index, (current) => ({ ...current, label: value }))}
                className={ROW_INPUT_CLASSES}
              />
            </label>
            <label className="block space-y-1.5">
              <BlockLabel label="English Translation" />
              <input
                value={scene.translation}
                maxLength={80}
                placeholder="e.g. At the café"
                onChange={({ target: { value } }) => updateItem(index, (current) => ({ ...current, translation: value }))}
                className={ROW_INPUT_CLASSES}
              />
            </label>
          </div>
        );
      })}
    </div>
  );
};
