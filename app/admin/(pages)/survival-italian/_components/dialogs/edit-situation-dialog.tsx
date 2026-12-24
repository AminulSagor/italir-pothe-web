"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

import Dialog from "@/components/UI/dialogs/dialog";
import {
  createSurvivalSentence,
  createSurvivalSituation,
  getSurvivalSummaryMetrics,
  updateSurvivalSituation,
  uploadSurvivalPdf,
  uploadSurvivalVideo,
} from "@/service/survival-italian/survival-italian.service";
import type {
  SurvivalSituation,
  UpdateSurvivalSituationPayload,
} from "@/types/survival-italian/survival-italian.type";

import {
  emptyPendingSentences,
  hasTypedSentence,
  savePendingSentences,
  TYPED_SENTENCE_MESSAGE,
  UNSAVED_SENTENCES_MESSAGE,
} from "../../../skill-builder-manager/career-track-studio/_components/pending-sentences-section";
import { useUploadOnce } from "../../_utils/use-upload-once";
import SituationForm from "../forms/situation-form";
import VisualIdentityPanel from "../forms/visual-identity-panel";

import PublishSuccessDialog from "./publish-success-dialog";

interface Props {
  open: boolean;
  situation: SurvivalSituation | null;
  onClose: () => void;
  onSaved: () => void;
}

const defaultIconKey = "bus";
const defaultCardColor = "#D9ECFF";
const MISSING_PDF_MESSAGE = "PDF দিন (Please add a PDF).";

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
};

export default function EditSituationDialog({
  open,
  situation,
  onClose,
  onSaved,
}: Props) {
  const [successOpen, setSuccessOpen] = useState(false);
  const [successTitle, setSuccessTitle] = useState("");
  const [selectedIconKey, setSelectedIconKey] = useState(defaultIconKey);
  const [selectedColor, setSelectedColor] = useState(defaultCardColor);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [pendingSentences, setPendingSentences] = useState(
    emptyPendingSentences,
  );
  // Set when a new situation was saved but some of its sentences were not.
  const [createdSituation, setCreatedSituation] =
    useState<SurvivalSituation | null>(null);
  const uploadOnce = useUploadOnce();

  useEffect(() => {
    if (!open) return;

    setSelectedIconKey(situation?.iconKey || defaultIconKey);
    setSelectedColor(situation?.cardColor || defaultCardColor);
    setError("");
    setPendingSentences(emptyPendingSentences);
    setCreatedSituation(null);
  }, [open, situation]);

  const handlePublish = async (
    payload: UpdateSurvivalSituationPayload,
    uploadedPdf: File | null,
    uploadedVideo: File | null,
  ) => {
    if (hasTypedSentence(pendingSentences)) {
      setError(TYPED_SENTENCE_MESSAGE);
      return;
    }

    const existingSituation = situation ?? createdSituation;

    if (!existingSituation && !uploadedPdf) {
      // The error box is at the top, out of sight from the publish button.
      toast.error(MISSING_PDF_MESSAGE);
      setError(MISSING_PDF_MESSAGE);
      return;
    }

    try {
      setIsSaving(true);
      setError("");

      const metrics = existingSituation ? null : await getSurvivalSummaryMetrics();

      const uploadedResourceFileId = uploadedPdf
        ? await uploadOnce(uploadedPdf, uploadSurvivalPdf)
        : undefined;

      const uploadedVideoFileId = uploadedVideo
        ? await uploadOnce(uploadedVideo, uploadSurvivalVideo)
        : undefined;

      const finalPayload: UpdateSurvivalSituationPayload = {
        ...payload,
        ...(uploadedVideoFileId ? { videoFileId: uploadedVideoFileId } : {}),
        iconKey: selectedIconKey,
        cardColor: selectedColor,
        ...(uploadedResourceFileId
          ? { resourceFileId: uploadedResourceFileId }
          : payload.resourceFileId !== undefined
            ? { resourceFileId: payload.resourceFileId }
            : {}),
        sortOrder: situation
          ? payload.sortOrder
          : (createdSituation?.sortOrder ??
            (metrics?.totalSituations || 0) + 1),
      };

      const savedSituation = existingSituation
        ? await updateSurvivalSituation(existingSituation.id, finalPayload)
        : await createSurvivalSituation(finalPayload);

      const unsavedSentences = await savePendingSentences(
        pendingSentences.items,
        (sentence) => createSurvivalSentence(savedSituation.id, sentence),
      );

      if (unsavedSentences.length > 0) {
        setCreatedSituation(savedSituation);
        setPendingSentences({
          ...emptyPendingSentences,
          items: unsavedSentences,
        });
        setError(UNSAVED_SENTENCES_MESSAGE);
        onSaved();
        return;
      }

      setSuccessTitle(savedSituation.title || finalPayload.title);
      onSaved();
      onClose();
      setSuccessOpen(true);
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        size="2xl"
        className="p-0"
      >
        <div className="grid md:grid-cols-[280px_1fr]">
          <VisualIdentityPanel
            selectedColor={selectedColor}
            selectedIconKey={selectedIconKey}
            onIconChange={setSelectedIconKey}
          />

          <div className="relative">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-6 top-6 flex size-10 items-center justify-center rounded-full bg-[#EEF2EE]"
            >
              <X className="size-5 text-[#4D574F]" />
            </button>

            <SituationForm
              situation={situation}
              selectedIconKey={selectedIconKey}
              selectedColor={selectedColor}
              error={error}
              isSaving={isSaving}
              pendingSentences={pendingSentences}
              onPendingSentencesChange={setPendingSentences}
              onColorChange={setSelectedColor}
              onDiscard={onClose}
              onPublish={handlePublish}
            />
          </div>
        </div>
      </Dialog>

      <PublishSuccessDialog
        open={successOpen}
        situationName={successTitle}
        onClose={() => setSuccessOpen(false)}
      />
    </>
  );
}
