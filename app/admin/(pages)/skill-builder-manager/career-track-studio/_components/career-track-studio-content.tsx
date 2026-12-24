"use client";

import { ArrowLeft, BookOpen, MonitorPlay } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import Button from "@/components/UI/buttons/button";
import {
  createCareerTrack,
  createSkillBuilderSentence,
  deleteCareerTrackIntroVideo,
  getCareerTrackDetails,
  getCareerTrackSummaryMetrics,
  getSkillBuilderFileReadUrl,
  getSkillBuilderSentences,
  openCareerTrackVideoModule,
  updateCareerTrack,
  updateCareerTrackResources,
  updateCareerTrackVideoTitle,
  uploadSkillBuilderPdf,
  uploadSkillBuilderVideo,
} from "@/service/skill-builder/skill-builder.service";
import type {
  SkillBuilderCareerTrack,
  SkillBuilderCareerTrackModule,
  UpdateCareerTrackPayload,
} from "@/types/skill-builder/skill-builder.type";

import CareerTrackFields from "./career-track-fields";
import CareerTrackResourceUploader from "./career-track-resource-uploader";
import ConnectedModulesPanel from "./connected-modules-panel";
import PendingSentencesSection, {
  emptyPendingSentences,
  hasTypedSentence,
  savePendingSentences,
  TYPED_SENTENCE_MESSAGE,
  UNSAVED_SENTENCES_MESSAGE,
} from "./pending-sentences-section";
import UnsavedChangesDialog from "./unsaved-changes-dialog";
import VideoSentencesSection from "./video-sentences-section";
import ConfirmActionDialog from "@/components/UI/dialogs/confirm-action-dialog";

const HUB_PATH = "/admin/skill-builder-manager";
const STUDIO_PATH = "/admin/skill-builder-manager/career-track-studio";
const MODULE_BUILDER_PATH =
  "/admin/skill-builder-manager/module-sentence-bank-builder";

const defaultForm = {
  title: "",
  subtitleBn: "",
  description: "",
  iconKey: "fork_knife",
  cardColor: "#FFEDE3",
  sortOrder: 1,
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
};

const getFileName = (
  file?: SkillBuilderCareerTrack["introVideoFile"] | null,
) => {
  return (
    file?.originalName || file?.fileName || file?.name || file?.title || ""
  );
};

const buildSnapshot = (params: {
  title: string;
  subtitleBn: string;
  description: string;
  iconKey: string;
  cardColor: string;
  sortOrder: number;
  introVideoFileId?: string | null;
  theoryResourceFileId?: string;
  introVideoFileName?: string;
  theoryPdfFileName?: string;
}) => {
  return JSON.stringify(params);
};

interface CareerTrackStudioContentProps {
  careerTrackIdFromUrl?: string;
  mode?: string;
}

export default function CareerTrackStudioContent({
  careerTrackIdFromUrl = "",
  mode = "",
}: CareerTrackStudioContentProps) {
  const router = useRouter();

  const isCreateMode = mode === "create" || !careerTrackIdFromUrl;

  const [careerTrackId, setCareerTrackId] = useState(careerTrackIdFromUrl);
  const [careerTrack, setCareerTrack] =
    useState<SkillBuilderCareerTrack | null>(null);

  const [title, setTitle] = useState(defaultForm.title);
  const [subtitleBn, setSubtitleBn] = useState(defaultForm.subtitleBn);
  const [description, setDescription] = useState(defaultForm.description);
  const [iconKey, setIconKey] = useState(defaultForm.iconKey);
  const [cardColor, setCardColor] = useState(defaultForm.cardColor);
  const [sortOrder, setSortOrder] = useState(defaultForm.sortOrder);

  const [videoTitle, setVideoTitle] = useState("");
  const [videoTitleBn, setVideoTitleBn] = useState("");
  const [videoDescription, setVideoDescription] = useState("");
  const [videoModuleId, setVideoModuleId] = useState("");
  const [pendingSentences, setPendingSentences] = useState(
    emptyPendingSentences,
  );
  const [sentencesRefreshKey, setSentencesRefreshKey] = useState(0);

  const [introVideoFile, setIntroVideoFile] = useState<File | null>(null);
  const [theoryPdfFile, setTheoryPdfFile] = useState<File | null>(null);
  const [introVideoDisplayName, setIntroVideoDisplayName] = useState("");
  const [theoryPdfDisplayName, setTheoryPdfDisplayName] = useState("");

  const [savedSnapshot, setSavedSnapshot] = useState("");
  const [pendingBack, setPendingBack] = useState(false);
  const [moduleRefreshKey, setModuleRefreshKey] = useState(0);
  const [isLoading, setIsLoading] = useState(!isCreateMode);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleteVideoDialogOpen, setIsDeleteVideoDialogOpen] = useState(false);
  const [isDeletingVideo, setIsDeletingVideo] = useState(false);

  const getActiveCareerTrackId = () => {
    return careerTrackId || careerTrack?.id || careerTrackIdFromUrl || "";
  };

  const getIntroVideoName = (track: SkillBuilderCareerTrack | null) => {
    return (
      getFileName(track?.introVideoFile) ||
      introVideoDisplayName ||
      (track?.introVideoFileId ? "Intro video attached" : "")
    );
  };

  const getTheoryPdfName = (track: SkillBuilderCareerTrack | null) => {
    return (
      getFileName(track?.theoryResourceFile) ||
      theoryPdfDisplayName ||
      (track?.theoryResourceFileId ? "Theory PDF attached" : "")
    );
  };

  const currentSnapshot = useMemo(
    () =>
      buildSnapshot({
        title,
        subtitleBn,
        description,
        iconKey,
        cardColor,
        sortOrder,
        introVideoFileId: careerTrack?.introVideoFileId,
        theoryResourceFileId: careerTrack?.theoryResourceFileId,
        introVideoFileName:
          introVideoFile?.name || getIntroVideoName(careerTrack),
        theoryPdfFileName: theoryPdfFile?.name || getTheoryPdfName(careerTrack),
      }),
    [
      title,
      subtitleBn,
      description,
      iconKey,
      cardColor,
      sortOrder,
      careerTrack,
      introVideoFile,
      theoryPdfFile,
      introVideoDisplayName,
      theoryPdfDisplayName,
    ],
  );

  const hasVideoTitleChanges =
    videoTitle.trim() !== (careerTrack?.interviewTitle || "") ||
    videoTitleBn.trim() !== (careerTrack?.interviewSubtitleBn || "") ||
    videoDescription.trim() !== (careerTrack?.interviewDescriptionBn || "");

  const hasUnsavedChanges =
    savedSnapshot !== "" &&
    (currentSnapshot !== savedSnapshot ||
      hasVideoTitleChanges ||
      pendingSentences.items.length > 0 ||
      hasTypedSentence(pendingSentences));

  useEffect(() => {
    if (isCreateMode) {
      const snapshot = buildSnapshot({
        ...defaultForm,
        introVideoFileId: undefined,
        theoryResourceFileId: undefined,
        introVideoFileName: "",
        theoryPdfFileName: "",
      });

      setSavedSnapshot(snapshot);
      setIsLoading(false);
      return;
    }

    if (!careerTrackIdFromUrl) return;

    let isMounted = true;

    const loadCareerTrack = async () => {
      try {
        setIsLoading(true);

        const details = await getCareerTrackDetails(careerTrackIdFromUrl);

        if (!isMounted) return;

        const loadedIntroVideoName =
          getFileName(details.introVideoFile) ||
          (details.introVideoFileId ? "Intro video attached" : "");

        const loadedTheoryPdfName =
          getFileName(details.theoryResourceFile) ||
          (details.theoryResourceFileId ? "Theory PDF attached" : "");

        setCareerTrack(details);
        setCareerTrackId(details.id);
        setTitle(details.title || "");
        setSubtitleBn(details.subtitleBn || "");
        setDescription(details.description || "");
        setIconKey(details.iconKey || defaultForm.iconKey);
        setCardColor(details.cardColor || defaultForm.cardColor);
        setSortOrder(details.sortOrder || 1);
        setVideoTitle(details.interviewTitle || "");
        setVideoTitleBn(details.interviewSubtitleBn || "");
        setVideoDescription(details.interviewDescriptionBn || "");
        setVideoModuleId(details.interviewModuleId || "");
        setIntroVideoDisplayName(loadedIntroVideoName);
        setTheoryPdfDisplayName(loadedTheoryPdfName);
        setIntroVideoFile(null);
        setTheoryPdfFile(null);

        setSavedSnapshot(
          buildSnapshot({
            title: details.title || "",
            subtitleBn: details.subtitleBn || "",
            description: details.description || "",
            iconKey: details.iconKey || defaultForm.iconKey,
            cardColor: details.cardColor || defaultForm.cardColor,
            sortOrder: details.sortOrder || 1,
            introVideoFileId: details.introVideoFileId,
            theoryResourceFileId: details.theoryResourceFileId,
            introVideoFileName: loadedIntroVideoName,
            theoryPdfFileName: loadedTheoryPdfName,
          }),
        );
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadCareerTrack();

    return () => {
      isMounted = false;
    };
  }, [careerTrackIdFromUrl, isCreateMode]);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges) return;

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  const handleBackRequest = () => {
    if (hasUnsavedChanges) {
      setPendingBack(true);
      return;
    }

    router.push(HUB_PATH);
  };

  const handleConfirmBack = () => {
    setPendingBack(false);
    router.push(HUB_PATH);
  };

  /** Returns false when some are left; those stay on the page for a retry. */
  const saveTrackSentences = async (trackId: string) => {
    if (pendingSentences.items.length === 0) return true;

    let remaining = pendingSentences.items;

    try {
      const { id: moduleId } = await openCareerTrackVideoModule(trackId);
      const last = await getSkillBuilderSentences(moduleId, {
        page: 1,
        limit: 1,
        sortBy: "sortOrder",
        sortOrder: "DESC",
      });
      let sortOrder = last.items[0]?.sortOrder || 0;

      remaining = await savePendingSentences(remaining, (sentence) => {
        sortOrder += 1;
        return createSkillBuilderSentence(moduleId, { ...sentence, sortOrder });
      });

      setVideoModuleId(moduleId);
      setSentencesRefreshKey((currentKey) => currentKey + 1);
    } catch {
      // Nothing was saved, so all of them stay.
    }

    setPendingSentences({ ...emptyPendingSentences, items: remaining });

    return remaining.length === 0;
  };

  const validateBeforeSave = () => {
    if (hasTypedSentence(pendingSentences)) {
      toast.error(TYPED_SENTENCE_MESSAGE);
      return false;
    }

    if (!title.trim()) {
      toast.error("Career track title is required.");
      return false;
    }

    if (isCreateMode && !theoryPdfFile) {
      toast.error("Theory PDF is required before creating a career track.");
      return false;
    }

    if (isCreateMode && !theoryPdfFile) {
      toast.error("Theory PDF is required before creating a career track.");
      return false;
    }

    return true;
  };

  const handleViewFile = async (fileId?: string | null) => {
    if (!fileId) {
      toast.error("No file is attached.");
      return;
    }

    try {
      const fileUrl = await getSkillBuilderFileReadUrl(fileId);
      window.open(fileUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleClearIntroVideo = () => {
    // A newly selected video has not been uploaded yet.
    if (introVideoFile) {
      setIntroVideoFile(null);

      setIntroVideoDisplayName(
        getFileName(careerTrack?.introVideoFile) ||
          (careerTrack?.introVideoFileId ? "Intro video attached" : ""),
      );

      return;
    }

    // No saved video exists.
    if (!careerTrack?.introVideoFileId) {
      return;
    }

    setIsDeleteVideoDialogOpen(true);
  };

  const handleConfirmDeleteIntroVideo = async () => {
    const activeCareerTrackId = getActiveCareerTrackId();

    if (!activeCareerTrackId) {
      toast.error("Career track ID is missing.");
      return;
    }

    try {
      setIsDeletingVideo(true);

      await deleteCareerTrackIntroVideo(activeCareerTrackId);

      const refreshedTrack = await getCareerTrackDetails(activeCareerTrackId);

      setCareerTrack(refreshedTrack);
      setIntroVideoFile(null);
      setIntroVideoDisplayName("");

      setSavedSnapshot(
        buildSnapshot({
          title,
          subtitleBn,
          description,
          iconKey,
          cardColor,
          sortOrder,
          introVideoFileId: null,
          theoryResourceFileId: refreshedTrack.theoryResourceFileId,
          introVideoFileName: "",
          theoryPdfFileName: getTheoryPdfName(refreshedTrack),
        }),
      );

      setIsDeleteVideoDialogOpen(false);
      toast.success("Introduction video deleted.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsDeletingVideo(false);
    }
  };

  const handleSaveTrack = async () => {
    if (!validateBeforeSave()) return;

    try {
      setIsSaving(true);

      const uploadedIntroVideoFileId = introVideoFile
        ? await uploadSkillBuilderVideo(introVideoFile)
        : undefined;

      const uploadedTheoryResourceFileId = theoryPdfFile
        ? await uploadSkillBuilderPdf(theoryPdfFile)
        : undefined;

      if (isCreateMode) {
        const metrics = await getCareerTrackSummaryMetrics();

        const createdTrack = await createCareerTrack({
          title: title.trim(),
          ...(subtitleBn.trim() ? { subtitleBn: subtitleBn.trim() } : {}),
          ...(description.trim() ? { description: description.trim() } : {}),
          iconKey,
          cardColor,
          ...(uploadedIntroVideoFileId
            ? { introVideoFileId: uploadedIntroVideoFileId }
            : {}),
          theoryResourceFileId: uploadedTheoryResourceFileId!,
          sortOrder:
            (metrics.totalCareerTracks || metrics.totalTracks || 0) + 1,
        });

        const areSentencesSaved = await saveTrackSentences(createdTrack.id);

        const savedIntroVideoName =
          getFileName(createdTrack.introVideoFile) ||
          introVideoFile?.name ||
          (createdTrack.introVideoFileId ? "Intro video attached" : "");

        const savedTheoryPdfName =
          getFileName(createdTrack.theoryResourceFile) ||
          theoryPdfFile?.name ||
          (createdTrack.theoryResourceFileId ? "Theory PDF attached" : "");

        setCareerTrack(createdTrack);
        setCareerTrackId(createdTrack.id);

        setTitle(createdTrack.title || title);
        setSubtitleBn(createdTrack.subtitleBn || subtitleBn);
        setDescription(createdTrack.description || description);
        setIconKey(createdTrack.iconKey || iconKey);
        setCardColor(createdTrack.cardColor || cardColor);
        setSortOrder(createdTrack.sortOrder || sortOrder);

        setIntroVideoDisplayName(savedIntroVideoName);
        setTheoryPdfDisplayName(savedTheoryPdfName);
        setIntroVideoFile(null);
        setTheoryPdfFile(null);

        setSavedSnapshot(
          buildSnapshot({
            title: createdTrack.title || title,
            subtitleBn: createdTrack.subtitleBn || subtitleBn,
            description: createdTrack.description || description,
            iconKey: createdTrack.iconKey || iconKey,
            cardColor: createdTrack.cardColor || cardColor,
            sortOrder: createdTrack.sortOrder || sortOrder,
            introVideoFileId: createdTrack.introVideoFileId,
            theoryResourceFileId: createdTrack.theoryResourceFileId,
            introVideoFileName: savedIntroVideoName,
            theoryPdfFileName: savedTheoryPdfName,
          }),
        );

        if (hasVideoTitleChanges) {
          try {
            await updateCareerTrackVideoTitle(createdTrack.id, {
              interviewTitle: videoTitle.trim(),
              interviewSubtitleBn: videoTitleBn.trim(),
              interviewDescriptionBn: videoDescription.trim(),
            });
          } catch {
            // The track exists already, so saving it again would duplicate it.
            toast.error("The introduction video title was not saved.");
          }
        }

        toast.success("Career track created. You can now attach modules.");
        if (!areSentencesSaved) toast.error(UNSAVED_SENTENCES_MESSAGE);

        router.replace(`${STUDIO_PATH}?careerTrackId=${createdTrack.id}`, {
          scroll: false,
        });

        return;
      }

      const activeCareerTrackId = getActiveCareerTrackId();

      if (!activeCareerTrackId) {
        throw new Error("Career track ID is missing.");
      }

      const updatePayload: UpdateCareerTrackPayload = {
        title: title.trim(),
        ...(subtitleBn.trim() ? { subtitleBn: subtitleBn.trim() } : {}),
        ...(description.trim() ? { description: description.trim() } : {}),
        iconKey,
        cardColor,
        sortOrder,
      };

      // Saved first, so the responses below already include the titles.
      if (hasVideoTitleChanges) {
        await updateCareerTrackVideoTitle(activeCareerTrackId, {
          interviewTitle: videoTitle.trim(),
          interviewSubtitleBn: videoTitleBn.trim(),
          interviewDescriptionBn: videoDescription.trim(),
        });
      }

      const updatedTrack = await updateCareerTrack(
        activeCareerTrackId,
        updatePayload,
      );

      const shouldUpdateResources =
        Boolean(uploadedIntroVideoFileId) ||
        Boolean(uploadedTheoryResourceFileId);

      const resourceUpdatedTrack = shouldUpdateResources
        ? await updateCareerTrackResources(activeCareerTrackId, {
            ...(uploadedIntroVideoFileId
              ? { introVideoFileId: uploadedIntroVideoFileId }
              : {}),
            ...(uploadedTheoryResourceFileId
              ? { theoryResourceFileId: uploadedTheoryResourceFileId }
              : {}),
          })
        : updatedTrack;

      const savedIntroVideoName =
        getFileName(resourceUpdatedTrack.introVideoFile) ||
        introVideoFile?.name ||
        introVideoDisplayName ||
        (resourceUpdatedTrack.introVideoFileId ? "Intro video attached" : "");

      const savedTheoryPdfName =
        getFileName(resourceUpdatedTrack.theoryResourceFile) ||
        theoryPdfFile?.name ||
        theoryPdfDisplayName ||
        (resourceUpdatedTrack.theoryResourceFileId
          ? "Theory PDF attached"
          : "");

      setCareerTrack(resourceUpdatedTrack);
      setCareerTrackId(resourceUpdatedTrack.id);
      setTitle(resourceUpdatedTrack.title || title);
      setSubtitleBn(resourceUpdatedTrack.subtitleBn || subtitleBn);
      setDescription(resourceUpdatedTrack.description || description);
      setIconKey(resourceUpdatedTrack.iconKey || iconKey);
      setCardColor(resourceUpdatedTrack.cardColor || cardColor);
      setSortOrder(resourceUpdatedTrack.sortOrder || sortOrder);
      setVideoTitle(resourceUpdatedTrack.interviewTitle || "");
      setVideoTitleBn(resourceUpdatedTrack.interviewSubtitleBn || "");
      setVideoDescription(resourceUpdatedTrack.interviewDescriptionBn || "");

      setIntroVideoDisplayName(savedIntroVideoName);
      setTheoryPdfDisplayName(savedTheoryPdfName);
      setIntroVideoFile(null);
      setTheoryPdfFile(null);

      setSavedSnapshot(
        buildSnapshot({
          title: resourceUpdatedTrack.title || title,
          subtitleBn: resourceUpdatedTrack.subtitleBn || subtitleBn,
          description: resourceUpdatedTrack.description || description,
          iconKey: resourceUpdatedTrack.iconKey || iconKey,
          cardColor: resourceUpdatedTrack.cardColor || cardColor,
          sortOrder: resourceUpdatedTrack.sortOrder || sortOrder,
          introVideoFileId: resourceUpdatedTrack.introVideoFileId,
          theoryResourceFileId: resourceUpdatedTrack.theoryResourceFileId,
          introVideoFileName: savedIntroVideoName,
          theoryPdfFileName: savedTheoryPdfName,
        }),
      );

      if (await saveTrackSentences(activeCareerTrackId)) {
        toast.success("Career track saved.");
      } else {
        toast.error(UNSAVED_SENTENCES_MESSAGE);
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handleAttachModule = () => {
    const activeCareerTrackId = getActiveCareerTrackId();

    if (!activeCareerTrackId) {
      toast.error("Save the career track first.");
      return;
    }

    router.push(
      `${MODULE_BUILDER_PATH}?careerTrackId=${activeCareerTrackId}&mode=create`,
    );
  };

  const handleEditModule = (module: SkillBuilderCareerTrackModule) => {
    const activeCareerTrackId = getActiveCareerTrackId();

    if (!activeCareerTrackId) {
      toast.error("Save the career track first.");
      return;
    }

    router.push(
      `${MODULE_BUILDER_PATH}?careerTrackId=${activeCareerTrackId}&moduleId=${module.id}`,
    );
  };

  return (
    <>
      <section className="space-y-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleBackRequest}
              className="mt-10 flex size-10 items-center justify-center rounded-full bg-white shadow-sm"
            >
              <ArrowLeft className="size-5 text-[#006B3F]" />
            </button>

            <div>
              <p className="text-sm text-[#5F675F]">
                Course Management &gt;{" "}
                <span className="font-medium text-[#202420]">
                  Career Track Studio
                </span>
              </p>

              <h1 className="mt-5 text-3xl font-bold text-[#202420]">
                Master Video Settings
              </h1>

              <p className="mt-2 text-base text-[#5F675F]">
                Manage the master introduction video and supporting educational
                materials for this career track.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              size="lg"
              disabled={isSaving}
              onClick={handleBackRequest}
            >
              DISCARD CHANGES
            </Button>

            <Button
              size="lg"
              disabled={isSaving || isLoading}
              onClick={handleSaveTrack}
            >
              {isSaving ? "SAVING..." : "SAVE TRACK"}
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="h-[420px] animate-pulse rounded-3xl bg-[#EEF2EE]" />
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <CareerTrackFields
                title={title}
                subtitleBn={subtitleBn}
                description={description}
                iconKey={iconKey}
                cardColor={cardColor}
                onTitleChange={setTitle}
                onSubtitleBnChange={setSubtitleBn}
                onDescriptionChange={setDescription}
                onIconKeyChange={setIconKey}
                onCardColorChange={setCardColor}
              />

              <div className="rounded-3xl bg-white p-7 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[#E6F7EC]">
                    <MonitorPlay className="size-6 text-[#006B3F]" />
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-[#202420]">
                      Master Introduction Video
                    </h2>

                    <p className="mt-1 text-sm text-[#5F675F]">
                      This video serves as the primary trailer for the career
                      track.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="videoTitle"
                      className="mb-2 block text-sm font-medium text-[#66736B]"
                    >
                      INTRODUCTION VIDEO TITLE
                    </label>

                    <input
                      id="videoTitle"
                      value={videoTitle}
                      maxLength={160}
                      onChange={(event) => setVideoTitle(event.target.value)}
                      placeholder="e.g., Preparati al colloquio"
                      className="h-14 w-full rounded-full bg-[#F3F5F1] px-6 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="videoTitleBn"
                      className="mb-2 block text-sm font-medium text-[#66736B]"
                    >
                      TITLE IN BANGLA
                    </label>

                    <input
                      id="videoTitleBn"
                      value={videoTitleBn}
                      maxLength={160}
                      onChange={(event) => setVideoTitleBn(event.target.value)}
                      placeholder="e.g., চাকরির ইন্টারভিউ প্রস্তুতি"
                      className="h-14 w-full rounded-full bg-[#F3F5F1] px-6 text-sm outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="videoDescription"
                      className="mb-2 block text-sm font-medium text-[#66736B]"
                    >
                      DESCRIPTION
                    </label>

                    <textarea
                      id="videoDescription"
                      rows={3}
                      value={videoDescription}
                      maxLength={500}
                      onChange={(event) =>
                        setVideoDescription(event.target.value)
                      }
                      placeholder="e.g., রেস্তোরাঁয় চাকরির ইন্টারভিউতে কী ধরনের প্রশ্ন করা হয় আর কীভাবে উত্তর দেবেন, তা জানতে ভিডিওটি দেখুন।"
                      className="w-full resize-none rounded-3xl bg-[#F3F5F1] px-6 py-4 text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <CareerTrackResourceUploader
                    label="INTRO VIDEO"
                    type="video"
                    file={introVideoFile}
                    existingFileId={careerTrack?.introVideoFileId}
                    existingFileName={getIntroVideoName(careerTrack)}
                    onFileSelect={(file) => {
                      setIntroVideoFile(file);
                      setIntroVideoDisplayName(file.name);
                    }}
                    onClear={handleClearIntroVideo}
                    onView={() => handleViewFile(careerTrack?.introVideoFileId)}
                  />
                </div>

                <div className="mt-6">
                  {/* Also shown on a saved track while a retry is due. */}
                  {!careerTrack ||
                  pendingSentences.items.length > 0 ||
                  hasTypedSentence(pendingSentences) ? (
                    <PendingSentencesSection
                      value={pendingSentences}
                      disabled={isSaving}
                      onChange={setPendingSentences}
                    />
                  ) : (
                    <VideoSentencesSection
                      key={`${careerTrack.id}:${sentencesRefreshKey}`}
                      careerTrackId={careerTrack.id}
                      initialModuleId={videoModuleId}
                    />
                  )}
                </div>
              </div>

              <div className="rounded-3xl bg-white p-7 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[#E6F7EC]">
                    <BookOpen className="size-6 text-[#006B3F]" />
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold text-[#202420]">
                      Theory Book Resource
                    </h2>

                    <p className="mt-1 text-sm text-[#5F675F]">
                      Manage the primary theoretical companion for this track.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <CareerTrackResourceUploader
                    label="INSTRUCTIONAL RESOURCE"
                    type="pdf"
                    file={theoryPdfFile}
                    existingFileId={careerTrack?.theoryResourceFileId}
                    existingFileName={getTheoryPdfName(careerTrack)}
                    onFileSelect={(file) => {
                      setTheoryPdfFile(file);
                      setTheoryPdfDisplayName(file.name);
                    }}
                    onClear={() => {
                      setTheoryPdfFile(null);
                    }}
                    onView={() =>
                      handleViewFile(careerTrack?.theoryResourceFileId)
                    }
                  />
                </div>
              </div>
            </div>

            <ConnectedModulesPanel
              careerTrackId={getActiveCareerTrackId() || undefined}
              refreshKey={moduleRefreshKey}
              onAttachModule={handleAttachModule}
              onEditModule={handleEditModule}
            />
          </div>
        )}
      </section>

      <UnsavedChangesDialog
        open={pendingBack}
        onCancel={() => setPendingBack(false)}
        onOk={handleConfirmBack}
      />
      <ConfirmActionDialog
        open={isDeleteVideoDialogOpen}
        title="Delete Introduction Video"
        description="Delete this introduction video from the career track? The track will remain available without a video."
        confirmLabel="Delete Video"
        danger
        isSubmitting={isDeletingVideo}
        onCancel={() => setIsDeleteVideoDialogOpen(false)}
        onConfirm={handleConfirmDeleteIntroVideo}
      />
    </>
  );
}
