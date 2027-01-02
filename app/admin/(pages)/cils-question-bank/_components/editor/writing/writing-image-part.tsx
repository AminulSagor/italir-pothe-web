"use client";

import Image from "next/image";
import { useState } from "react";
import { ClipboardCheck, FileText, ImageIcon, ImagePlus, LoaderCircle, Ruler, Trash2 } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import { MEDIA_LIMITS } from "@/service/cils-exam/question-set.service";
import type { ImageWritingContent } from "@/types/cils-exam/question-set.type";

import { changeItem, useSetForm } from "../../../_hooks/use-set-form";
import { countWords } from "../../../_utils/word-count.util";
import MediaUpload from "../shared/media-upload";
import NumberField from "../shared/number-field";
import SectionCard from "../shared/section-card";
import SubCard from "../shared/sub-card";

type WritingImage = ImageWritingContent["images"][number];

const WritingImagePart = () => {
  const { content, update, files, addFile, trackUpload } = useSetForm<ImageWritingContent>();
  const [selected, setSelected] = useState(0);
  const { images, minWords, maxWords } = content;
  const image = images[selected];
  const uploadedCount = images.filter(({ imageFileId }) => imageFileId && files[imageFileId]).length;

  const setField = <K extends keyof ImageWritingContent>(name: K, value: ImageWritingContent[K]) =>
    update((current) => ({ ...current, [name]: value }));

  const changeImage = (index: number, patch: Partial<WritingImage>) =>
    update((current) => ({ ...current, images: changeItem(current.images, index, patch) }));

  return (
    <SectionCard
      icon={ImageIcon}
      title="Part 1: Image Description Prompt"
      badge="CILS A2 · Prova 1"
      subtitle="Upload two scene images. Click an image to write its own model answer and grading criteria."
      meta={`${minWords}–${maxWords} words`}
    >
      <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <SubCard
          icon={ImageIcon}
          title="Image"
          badge={<ToneBadge tone="lime">{uploadedCount} / 2 Uploaded</ToneBadge>}
        >
          {images.map(({ imageFileId }, index) => {
            const file = imageFileId ? files[imageFileId] : undefined;
            const name = `Image ${index + 1}`;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border-4 bg-white ${
                  index === selected ? "border-[#2E5A12]" : "border-transparent ring-1 ring-inset ring-[#DDE3DD]"
                }`}
              >
                {file ? (
                  <button
                    type="button"
                    aria-label={`Select ${name}`}
                    aria-pressed={index === selected}
                    onClick={() => setSelected(index)}
                    className="relative block aspect-[4/3] w-full"
                  >
                    <Image src={file.url} alt={name} fill unoptimized sizes="320px" className="object-cover" />
                  </button>
                ) : (
                  <MediaUpload
                    media="image"
                    trackUpload={trackUpload}
                    onUploaded={(uploaded) => {
                      addFile(uploaded);
                      changeImage(index, { imageFileId: uploaded.fileId });
                    }}
                    className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 text-center text-xs font-bold text-[#2E5A12] hover:bg-[#F7F9F6]"
                    overClassName="bg-[#EEF9E4]"
                  >
                    {(progress) => (
                      <>
                        {progress === null ? (
                          <ImagePlus className="h-6 w-6" />
                        ) : (
                          <LoaderCircle className="h-6 w-6 animate-spin" />
                        )}
                        {progress === null ? "Upload Scene Image" : `Uploading ${progress}%`}
                        <span className="text-[10px] font-normal text-[#657069]">{MEDIA_LIMITS.image}</span>
                        {imageFileId && progress === null && (
                          <span className="text-[10px] text-[#B42318]">The saved image is gone.</span>
                        )}
                      </>
                    )}
                  </MediaUpload>
                )}
                <div className="flex items-center justify-between gap-2 border-t border-[#EEF1EE] px-3 py-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setSelected(index)}
                    className="min-w-0 truncate font-semibold text-[#3A433C]"
                  >
                    {name}
                    {file && ` · ${file.originalName}`}
                  </button>
                  {file && (
                    <button
                      type="button"
                      onClick={() => changeImage(index, { imageFileId: null })}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#B42318]"
                    >
                      <Trash2 className="h-3 w-3" />
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </SubCard>

        <div className="space-y-4">
          <SubCard icon={FileText} title="Candidate Instructions">
            <LabeledField
              label="Task Title (Italian)"
              value={content.taskTitle}
              onChange={(event) => setField("taskTitle", event.target.value)}
            />
            <LabeledTextarea
              label="Candidate Instructions (Italian)"
              value={content.instructions}
              onChange={(event) => setField("instructions", event.target.value)}
            />
          </SubCard>
          <SubCard
            icon={Ruler}
            title="Word Count Limits"
            badge={
              <ToneBadge tone="lime">
                Target: {minWords}–{maxWords} words
              </ToneBadge>
            }
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberField
                label="Minimum Word Count"
                suffix="words"
                value={minWords}
                onChange={(value) => setField("minWords", value)}
              />
              <NumberField
                label="Maximum Word Count"
                suffix="words"
                value={maxWords}
                onChange={(value) => setField("maxWords", value)}
              />
            </div>
          </SubCard>
          <SubCard
            icon={ClipboardCheck}
            title={`Expected Answer Key & Grading Criteria · Image ${selected + 1}`}
            badge={<ToneBadge tone="green">{countWords(image.modelAnswer)} words</ToneBadge>}
          >
            <LabeledTextarea
              label="Model Answer Key (Italian Reference)"
              rows={4}
              value={image.modelAnswer}
              onChange={(event) => changeImage(selected, { modelAnswer: event.target.value })}
            />
            <LabeledTextarea
              label="Grading Criteria & Examiner Rubric"
              rows={4}
              value={image.gradingCriteria}
              onChange={(event) => changeImage(selected, { gradingCriteria: event.target.value })}
            />
          </SubCard>
        </div>
      </div>
    </SectionCard>
  );
};

export default WritingImagePart;
