"use client";

import { useState } from "react";
import { Info } from "lucide-react";

import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledSelect from "@/components/UI/inputs/labeled-select";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import ToggleSwitch from "@/components/UI/inputs/toggle-switch";
import type { EditorBlock as EditorBlockConfig } from "@/types/play-and-learn/question-editor.type";

import AudioBlock from "./blocks/audio-block";
import ChipsBlock from "./blocks/chips-block";
import ChoicesBlock from "./blocks/choices-block";
import PairsBlock from "./blocks/pairs-block";
import QuestionsBlock from "./blocks/questions-block";
import SequenceBlock from "./blocks/sequence-block";
import SlotsBlock from "./blocks/slots-block";

interface EditorBlockProps {
  block: EditorBlockConfig;
}

const TextBlock = ({ label, value, hint }: { label: string; value: string; hint?: string }) => {
  const [text, setText] = useState(value);
  return <LabeledField label={label} value={text} suffix={hint} onChange={(event) => setText(event.target.value)} />;
};

const TextareaBlock = ({ label, value, hint, rows }: { label: string; value: string; hint?: string; rows?: number }) => {
  const [text, setText] = useState(value);
  return <LabeledTextarea label={label} hint={hint} rows={rows} value={text} onChange={(event) => setText(event.target.value)} />;
};

const SelectBlock = ({ label, value, options }: { label: string; value: string; options: string[] }) => {
  const [selected, setSelected] = useState(value);
  return (
    <LabeledSelect
      label={label}
      value={selected}
      onChange={(event) => setSelected(event.target.value)}
      options={options.map((option) => ({ value: option, label: option }))}
    />
  );
};

const ToggleBlock = ({ label, description, value }: { label: string; description: string; value: boolean }) => {
  const [checked, setChecked] = useState(value);
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E4E9E4] bg-[#FAFBFA] p-3">
      <div>
        <p className="text-xs font-bold text-[#202420]">{label}</p>
        <p className="text-[11px] text-[#657069]">{description}</p>
      </div>
      <ToggleSwitch checked={checked} onChange={setChecked} label={label} />
    </div>
  );
};

const EditorBlock = ({ block }: EditorBlockProps) => {
  switch (block.kind) {
    case "audio":
      return <AudioBlock label={block.label} fileName={block.fileName} meta={block.meta} />;
    case "text":
      return <TextBlock label={block.label} value={block.value} hint={block.hint} />;
    case "textarea":
      return <TextareaBlock label={block.label} value={block.value} hint={block.hint} rows={block.rows} />;
    case "select":
      return <SelectBlock label={block.label} value={block.value} options={block.options} />;
    case "row":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {block.blocks.map((child, index) => (
            <EditorBlock key={index} block={child} />
          ))}
        </div>
      );
    case "toggle":
      return <ToggleBlock label={block.label} description={block.description} value={block.value} />;
    case "choices":
      return (
        <ChoicesBlock
          label={block.label}
          hint={block.hint}
          choices={block.choices}
          correctId={block.correctId}
          letters={block.letters}
        />
      );
    case "chips":
      return <ChipsBlock label={block.label} hint={block.hint} chips={block.chips} addLabel={block.addLabel} />;
    case "pairs":
      return <PairsBlock label={block.label} leftLabel={block.leftLabel} rightLabel={block.rightLabel} pairs={block.pairs} />;
    case "sequence":
      return <SequenceBlock label={block.label} items={block.items} addLabel={block.addLabel} />;
    case "slots":
      return <SlotsBlock media={block.media} columns={block.columns} slots={block.slots} />;
    case "questions":
      return <QuestionsBlock questions={block.questions} />;
    case "note":
      return (
        <p className="flex gap-2 rounded-xl border border-[#F5C79A] bg-[#FDF1E4] p-3 text-[11px] text-[#8A4B12]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {block.text}
        </p>
      );
  }
};

export default EditorBlock;
