"use client";

import { MonitorPlay, Pencil, Plus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import Button from "@/components/UI/buttons/button";
import Card from "@/components/UI/cards/card";
import { getSurvivalMainGuide } from "@/service/survival-italian/survival-italian.service";
import type { SurvivalMainGuide } from "@/types/survival-italian/survival-italian.type";

import MainGuideDialog from "./dialogs/main-guide-dialog";

const getBadges = (guide: SurvivalMainGuide) =>
  [
    guide.videoFileId ? "Video attached" : "",
    guide.sentenceCount > 0 ? `${guide.sentenceCount} sentences` : "",
    guide.resourceFileId ? "PDF attached" : "",
  ].filter(Boolean);

/** The green card at the top of the app's Survival Italian page. */
export default function MainGuideSection() {
  const [guide, setGuide] = useState<SurvivalMainGuide | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const loadGuide = useCallback(async () => {
    try {
      const response = await getSurvivalMainGuide();

      setGuide(response.guide);
      setError("");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Failed to load the main introduction video.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGuide();
  }, [loadGuide]);

  const handleClose = () => {
    setIsDialogOpen(false);
    // Sentences are saved on their own, so the count may have changed.
    void loadGuide();
  };

  return (
    <>
      <Card padding="lg" rounded="3xl" shadow="sm">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#EDF6EF]">
              <MonitorPlay className="size-6 text-[#006B3F]" />
            </div>

            <div className="min-w-0">
              <h2 className="text-base font-semibold text-[#202420]">
                Main Introduction Video
              </h2>

              {guide ? (
                <>
                  <p className="mt-1 break-words text-sm text-[#202420]">
                    {guide.videoTitle}
                  </p>

                  {guide.videoTitleBn ? (
                    <p className="break-words text-sm text-[#5F675F]">
                      {guide.videoTitleBn}
                    </p>
                  ) : null}

                  <div className="mt-2 flex flex-wrap gap-2">
                    {getBadges(guide).map((badge) => (
                      <span
                        key={badge}
                        className="rounded-full bg-[#E8F5EC] px-3 py-1 text-xs text-[#2E8B57]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </>
              ) : null}

              {error ? (
                <p className="mt-1 text-sm text-[#D92D20]">{error}</p>
              ) : null}
            </div>
          </div>

          <Button
            variant={guide ? "outline" : undefined}
            // After a failed load, "Add" could overwrite a saved guide.
            disabled={isLoading || Boolean(error)}
            onClick={() => setIsDialogOpen(true)}
          >
            {guide ? (
              <Pencil className="mr-2 size-4" />
            ) : (
              <Plus className="mr-2 size-4" />
            )}
            {guide ? "Edit" : "Add"}
          </Button>
        </div>
      </Card>

      {isDialogOpen ? (
        <MainGuideDialog guide={guide} onClose={handleClose} />
      ) : null}
    </>
  );
}
