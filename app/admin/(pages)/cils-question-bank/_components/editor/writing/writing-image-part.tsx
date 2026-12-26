"use client";

import { ClipboardCheck, FileText, ImageIcon, ImagePlus, Ruler, Trash2 } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { WritingEditorData } from "@/types/cils-exam/editor.type";

import SectionCard from "../shared/section-card";

type ImagePartFields = Omit<WritingEditorData, "messages">;

interface WritingImagePartProps {
  data: ImagePartFields;
  onChange: <K extends keyof ImagePartFields>(key: K, value: ImagePartFields[K]) => void;
  onAddImage: () => void;
  onRemoveImage: (id: string) => void;
}

const SubCard = ({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof FileText;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
    <p className="mb-3 flex items-center gap-2 text-sm font-bold text-[#202420]">
      <Icon className="h-4 w-4 text-[#2E5A12]" />
      {title}
    </p>
    <div className="space-y-3">{children}</div>
  </div>
);

const WritingImagePart = ({ data, onChange, onAddImage, onRemoveImage }: WritingImagePartProps) => {
  return (
    <SectionCard
      icon={ImageIcon}
      title="Part 1: Image Description Prompt"
      badge="CILS A2 · Prova 1"
      subtitle="Pair a clear real-world scene image with Italian instructions, word count boundaries, and an examiner rubric."
    >
      <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <SubCard icon={ImageIcon} title="Image">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-[#3A433C]">
            Uploaded Prompts
            <ToneBadge tone="lime">{data.images.length} / 2 Uploaded</ToneBadge>
          </div>
          {data.images.map((image) => (
            <div key={image.id} className="overflow-hidden rounded-xl border border-[#DDE3DD] bg-white">
              <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-[#F3E3C7] via-[#E7C9A0] to-[#B8875A] text-white">
                <ImageIcon className="h-10 w-10 opacity-80" />
              </div>
              <div className="flex items-center justify-between px-3 py-2 text-[11px]">
                <span className="truncate text-[#3A433C]">{image.fileName}</span>
                <button
                  type="button"
                  onClick={() => onRemoveImage(image.id)}
                  className="inline-flex items-center gap-1 font-semibold text-[#B42318]"
                >
                  <Trash2 className="h-3 w-3" />
                  Remove
                </button>
              </div>
            </div>
          ))}
          {data.images.length < 2 && (
            <button
              type="button"
              onClick={onAddImage}
              className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-[#CFD8CF] bg-white py-6 text-xs font-bold text-[#2E5A12] hover:border-[#2E5A12]"
            >
              <ImagePlus className="h-5 w-5" />
              Upload Scene Image
            </button>
          )}
        </SubCard>

        <div className="space-y-4">
          <SubCard icon={FileText} title="Candidate Instructions">
            <LabeledField
              label="Task Title (Italian)"
              value={data.taskTitle}
              onChange={(event) => onChange("taskTitle", event.target.value)}
            />
            <LabeledTextarea
              label="Candidate Instructions (Italian)"
              value={data.instructions}
              onChange={(event) => onChange("instructions", event.target.value)}
            />
          </SubCard>
          <SubCard icon={Ruler} title="Word Count Limits">
            <div className="grid gap-3 sm:grid-cols-2">
              <LabeledField
                label="Minimum Word Count"
                type="number"
                suffix="words"
                value={data.minWords}
                onChange={(event) => onChange("minWords", Number(event.target.value) || 0)}
              />
              <LabeledField
                label="Maximum Word Count"
                type="number"
                suffix="words"
                value={data.maxWords}
                onChange={(event) => onChange("maxWords", Number(event.target.value) || 0)}
              />
            </div>
          </SubCard>
          <SubCard icon={ClipboardCheck} title="Expected Answer Key & Grading">
            <LabeledTextarea
              label="Model Answer Key (Italian Reference)"
              rows={4}
              value={data.answerKey}
              onChange={(event) => onChange("answerKey", event.target.value)}
            />
            <LabeledTextarea
              label="Grading Criteria & Examiner Rubric"
              rows={4}
              value={data.rubric}
              onChange={(event) => onChange("rubric", event.target.value)}
            />
          </SubCard>
        </div>
      </div>
    </SectionCard>
  );
};

export default WritingImagePart;
