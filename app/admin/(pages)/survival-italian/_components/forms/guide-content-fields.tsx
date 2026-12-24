"use client";

import toast from "react-hot-toast";

import { getSurvivalResourceReadUrl } from "@/service/survival-italian/survival-italian.service";
import type { SurvivalGuideContent } from "@/types/survival-italian/survival-italian.type";

import CareerTrackResourceUploader from "../../../skill-builder-manager/career-track-studio/_components/career-track-resource-uploader";
import PendingSentencesSection, {
  type PendingSentences,
} from "../../../skill-builder-manager/career-track-studio/_components/pending-sentences-section";
import SurvivalSentencesSection from "./survival-sentences-section";

interface GuideContentFieldsProps {
  content: SurvivalGuideContent;
  videoFile: File | null;
  /** Missing until the situation is saved for the first time. */
  situationId?: string;
  /** Used only while there is no situationId. */
  pendingSentences: PendingSentences;
  disabled?: boolean;
  onContentChange: (content: SurvivalGuideContent) => void;
  onVideoFileChange: (file: File | null) => void;
  onPendingSentencesChange: (sentences: PendingSentences) => void;
}

const inputClassName =
  "w-full bg-[#F3F5F1] px-6 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-60";

export const emptyGuideContent: SurvivalGuideContent = {
  videoTitle: "",
  videoTitleBn: "",
  description: "",
  videoFileId: null,
};

export const openSurvivalFile = async (fileId: string) => {
  try {
    const fileUrl = await getSurvivalResourceReadUrl(fileId);

    window.open(fileUrl, "_blank", "noopener,noreferrer");
  } catch (error) {
    toast.error(
      error instanceof Error ? error.message : "The file could not be opened.",
    );
  }
};

/** Video, its texts and the sentences, shown on the app's detail page. */
export default function GuideContentFields({
  content,
  videoFile,
  situationId,
  pendingSentences,
  disabled = false,
  onContentChange,
  onVideoFileChange,
  onPendingSentencesChange,
}: GuideContentFieldsProps) {
  const { videoFileId } = content;

  return (
    <>
      <div>
        <label
          htmlFor="survivalVideoTitle"
          className="mb-2 block text-sm text-[#66736B]"
        >
          VIDEO TITLE
        </label>

        <input
          id="survivalVideoTitle"
          value={content.videoTitle || ""}
          maxLength={160}
          disabled={disabled}
          onChange={(event) =>
            onContentChange({ ...content, videoTitle: event.target.value })
          }
          className={`${inputClassName} h-14 rounded-full`}
        />
      </div>

      <div>
        <label
          htmlFor="survivalVideoTitleBn"
          className="mb-2 block text-sm text-[#66736B]"
        >
          TITLE IN BANGLA
        </label>

        <input
          id="survivalVideoTitleBn"
          value={content.videoTitleBn || ""}
          maxLength={160}
          disabled={disabled}
          onChange={(event) =>
            onContentChange({ ...content, videoTitleBn: event.target.value })
          }
          className={`${inputClassName} h-14 rounded-full`}
        />
      </div>

      <div>
        <label
          htmlFor="survivalDescription"
          className="mb-2 block text-sm text-[#66736B]"
        >
          DESCRIPTION
        </label>

        <textarea
          id="survivalDescription"
          rows={3}
          value={content.description || ""}
          maxLength={500}
          disabled={disabled}
          onChange={(event) =>
            onContentChange({ ...content, description: event.target.value })
          }
          className={`${inputClassName} resize-none rounded-3xl py-4`}
        />
      </div>

      <CareerTrackResourceUploader
        label="VIDEO"
        type="video"
        file={videoFile}
        existingFileId={videoFileId}
        existingFileName={videoFileId ? "Video attached" : undefined}
        onFileSelect={onVideoFileChange}
        onClear={() => {
          if (videoFile) {
            onVideoFileChange(null);
          } else {
            onContentChange({ ...content, videoFileId: null });
          }
        }}
        onView={
          videoFileId ? () => void openSurvivalFile(videoFileId) : undefined
        }
      />

      <div>
        <p className="mb-3 text-sm text-[#66736B]">SENTENCES</p>

        {situationId ? (
          <SurvivalSentencesSection
            key={situationId}
            situationId={situationId}
          />
        ) : (
          <PendingSentencesSection
            value={pendingSentences}
            disabled={disabled}
            onChange={onPendingSentencesChange}
          />
        )}
      </div>
    </>
  );
}
