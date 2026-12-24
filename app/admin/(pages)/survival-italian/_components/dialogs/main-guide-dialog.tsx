"use client";

import { X } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

import Button from "@/components/UI/buttons/button";
import Dialog from "@/components/UI/dialogs/dialog";
import {
  createSurvivalSentence,
  saveSurvivalMainGuide,
  uploadSurvivalPdf,
  uploadSurvivalVideo,
} from "@/service/survival-italian/survival-italian.service";
import type { SurvivalMainGuide } from "@/types/survival-italian/survival-italian.type";

import CareerTrackResourceUploader from "../../../skill-builder-manager/career-track-studio/_components/career-track-resource-uploader";
import {
  emptyPendingSentences,
  hasTypedSentence,
  savePendingSentences,
  TYPED_SENTENCE_MESSAGE,
  UNSAVED_SENTENCES_MESSAGE,
} from "../../../skill-builder-manager/career-track-studio/_components/pending-sentences-section";
import { useUploadOnce } from "../../_utils/use-upload-once";
import GuideContentFields, {
  emptyGuideContent,
  openSurvivalFile,
} from "../forms/guide-content-fields";

interface MainGuideDialogProps {
  guide: SurvivalMainGuide | null;
  onClose: () => void;
}

/** Mount it only while open, so every opening starts from the saved values. */
export default function MainGuideDialog({
  guide,
  onClose,
}: MainGuideDialogProps) {
  const [content, setContent] = useState(() =>
    guide
      ? {
          videoTitle: guide.videoTitle,
          videoTitleBn: guide.videoTitleBn,
          description: guide.description,
          videoFileId: guide.videoFileId,
        }
      : emptyGuideContent,
  );
  const [resourceFileId, setResourceFileId] = useState(
    guide?.resourceFileId ?? null,
  );
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [pendingSentences, setPendingSentences] = useState(
    emptyPendingSentences,
  );
  const uploadOnce = useUploadOnce();

  const handlePublish = async () => {
    if (hasTypedSentence(pendingSentences)) {
      setError(TYPED_SENTENCE_MESSAGE);
      return;
    }

    try {
      setIsSaving(true);
      setError("");

      const [videoFileId, pdfFileId] = await Promise.all([
        videoFile
          ? uploadOnce(videoFile, uploadSurvivalVideo)
          : content.videoFileId,
        pdfFile ? uploadOnce(pdfFile, uploadSurvivalPdf) : resourceFileId,
      ]);

      const saved = await saveSurvivalMainGuide({
        ...content,
        videoFileId,
        resourceFileId: pdfFileId,
      });

      const unsavedSentences = await savePendingSentences(
        pendingSentences.items,
        (sentence) => createSurvivalSentence(saved.guide.id, sentence),
      );

      if (unsavedSentences.length > 0) {
        setPendingSentences({
          ...emptyPendingSentences,
          items: unsavedSentences,
        });
        setError(UNSAVED_SENTENCES_MESSAGE);
        return;
      }

      toast.success("Main introduction video published.");
      onClose();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Closing halfway through an upload would hide its result.
  const handleClose = () => {
    if (!isSaving) onClose();
  };

  return (
    <Dialog open onClose={handleClose} size="xl">
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-bold text-[#202420]">
            Main Introduction Video
          </h2>

          <button
            type="button"
            aria-label="Close"
            onClick={handleClose}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EEF2EE]"
          >
            <X className="size-5 text-[#4D574F]" />
          </button>
        </div>

        <GuideContentFields
          content={content}
          videoFile={videoFile}
          situationId={guide?.id}
          disabled={isSaving}
          onContentChange={setContent}
          onVideoFileChange={setVideoFile}
          pendingSentences={pendingSentences}
          onPendingSentencesChange={setPendingSentences}
        />

        <CareerTrackResourceUploader
          label="PDF"
          type="pdf"
          file={pdfFile}
          existingFileId={resourceFileId}
          existingFileName={resourceFileId ? "PDF attached" : undefined}
          onFileSelect={setPdfFile}
          onClear={() => {
            if (pdfFile) {
              setPdfFile(null);
            } else {
              setResourceFileId(null);
            }
          }}
          onView={
            resourceFileId
              ? () => void openSurvivalFile(resourceFileId)
              : undefined
          }
        />

        {error ? (
          <div className="rounded-2xl border border-[#F7C6C7] bg-[#FFF8F8] px-4 py-3 text-sm text-[#D92D20]">
            {error}
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-[#EEF2EE] pt-6 md:flex-row md:items-center md:justify-between">
          <button
            type="button"
            disabled={isSaving}
            className="text-sm text-[#4D574F] disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleClose}
          >
            Discard Changes
          </button>

          <Button
            size="lg"
            disabled={isSaving || !content.videoTitle?.trim()}
            className="px-10"
            onClick={handlePublish}
          >
            {isSaving ? "PUBLISHING..." : "PUBLISH TO APP ▷"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
