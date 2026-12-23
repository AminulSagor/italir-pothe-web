"use client";

import { ListMusic, MessagesSquare } from "lucide-react";

import Button from "@/components/UI/buttons/button";
import type { CareerTrackInterviewFields } from "@/types/skill-builder/skill-builder.type";

import CareerTrackResourceUploader from "./career-track-resource-uploader";

interface InterviewGuideCardProps {
  isTrackSaved: boolean;
  fields: CareerTrackInterviewFields;
  videoFile: File | null;
  existingVideoFileId?: string | null;
  existingVideoName?: string;
  onFieldChange: (
    field: keyof CareerTrackInterviewFields,
    value: string,
  ) => void;
  onVideoSelect: (file: File) => void;
  onVideoClear: () => void;
  onVideoView: () => void;
  onManageSentences: () => void;
}

interface InterviewInput {
  field: keyof CareerTrackInterviewFields;
  label: string;
  placeholder: string;
}

const INPUTS: InterviewInput[] = [
  {
    field: "interviewTitle",
    label: "CARD TITLE",
    placeholder: "Preparati al colloquio",
  },
  {
    field: "interviewSubtitleBn",
    label: "CARD BANGLA SUBTITLE",
    placeholder: "চাকরির ইন্টারভিউ প্রস্তুতি",
  },
  {
    field: "interviewHeading",
    label: "PAGE HEADING",
    placeholder: "Il colloquio di lavoro",
  },
  {
    field: "interviewVideoTitle",
    label: "VIDEO TITLE",
    placeholder: "Come prepararsi",
  },
];

export default function InterviewGuideCard({
  isTrackSaved,
  fields,
  videoFile,
  existingVideoFileId,
  existingVideoName,
  onFieldChange,
  onVideoSelect,
  onVideoClear,
  onVideoView,
  onManageSentences,
}: InterviewGuideCardProps) {
  return (
    <div className="rounded-3xl bg-white p-7 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#E6F7EC]">
          <MessagesSquare className="size-6 text-[#006B3F]" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[#202420]">
            Interview Guide
          </h2>

          <p className="mt-1 text-sm text-[#5F675F]">
            {isTrackSaved
              ? "The dark green card in the app. It is shown only when it has a title. The Theory PDF above opens from this page."
              : "Save the career track first, then add its interview guide."}
          </p>
        </div>
      </div>

      {isTrackSaved ? (
        <div className="mt-6 space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            {INPUTS.map(({ field, label, placeholder }) => (
              <div key={field}>
                <label
                  htmlFor={field}
                  className="mb-2 block text-sm font-medium text-[#66736B]"
                >
                  {label}
                </label>

                <input
                  id={field}
                  value={fields[field]}
                  maxLength={160}
                  placeholder={placeholder}
                  onChange={(event) => onFieldChange(field, event.target.value)}
                  className="h-14 w-full rounded-full bg-[#F3F5F1] px-6 text-sm outline-none"
                />
              </div>
            ))}
          </div>

          <div>
            <label
              htmlFor="interviewDescriptionBn"
              className="mb-2 block text-sm font-medium text-[#66736B]"
            >
              PAGE BANGLA DESCRIPTION
            </label>

            <textarea
              id="interviewDescriptionBn"
              value={fields.interviewDescriptionBn}
              maxLength={500}
              rows={3}
              placeholder="রেস্তোরাঁয় চাকরির ইন্টারভিউতে কী ধরনের প্রশ্ন করা হয় আর কীভাবে উত্তর দেবেন, তা জানতে ভিডিওটি দেখুন।"
              onChange={(event) =>
                onFieldChange("interviewDescriptionBn", event.target.value)
              }
              className="w-full resize-none rounded-3xl bg-[#F3F5F1] px-6 py-4 text-sm outline-none"
            />
          </div>

          <CareerTrackResourceUploader
            label="INTERVIEW VIDEO"
            type="video"
            file={videoFile}
            existingFileId={existingVideoFileId}
            existingFileName={existingVideoName}
            onFileSelect={onVideoSelect}
            onClear={onVideoClear}
            onView={onVideoView}
          />

          <div className="flex flex-col gap-4 rounded-3xl border border-[#E5ECE6] bg-[#F8FBF7] p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#E6F7EC] text-[#006B3F]">
                <ListMusic className="size-5" />
              </div>

              <div>
                <h4 className="text-sm font-medium text-[#202420]">
                  Interview sentences
                </h4>

                <p className="mt-1 text-xs text-[#66736B]">
                  The app shows them in the order you add them.
                </p>
              </div>
            </div>

            <Button variant="outline" onClick={onManageSentences}>
              MANAGE SENTENCES
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
