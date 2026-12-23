"use client";

import { Pencil, PlusCircle, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import Button from "@/components/UI/buttons/button";
import {
  createSkillBuilderSentence,
  deleteSkillBuilderSentence,
  getSkillBuilderSentences,
  openCareerTrackVideoModule,
  updateSkillBuilderSentence,
} from "@/service/skill-builder/skill-builder.service";
import type {
  SkillBuilderSentence,
  SkillBuilderSentenceListResponse,
} from "@/types/skill-builder/skill-builder.type";

import SentenceBankPagination from "../../module-sentence-bank-builder/_components/sentence-bank-pagination";

const PAGE_SIZE = 10;
const MAX_LENGTH = 300;

interface VideoSentencesSectionProps {
  careerTrackId: string;
  /** Empty until the first sentence is added. */
  initialModuleId: string;
}

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
};

/** Sentences the app opens from the button below the introduction video. */
export default function VideoSentencesSection({
  careerTrackId,
  initialModuleId,
}: VideoSentencesSectionProps) {
  const [moduleId, setModuleId] = useState(initialModuleId);
  const [sentenceList, setSentenceList] =
    useState<SkillBuilderSentenceListResponse | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSentence, setEditingSentence] =
    useState<SkillBuilderSentence | null>(null);
  const [italianSentence, setItalianSentence] = useState("");
  const [bengaliTranslation, setBengaliTranslation] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const loadSentences = useCallback(
    async (activeModuleId: string, page: number) => {
      const params = {
        limit: PAGE_SIZE,
        sortBy: "sortOrder",
        sortOrder: "ASC",
      } as const;

      let list = await getSkillBuilderSentences(activeModuleId, {
        ...params,
        page,
      });

      // The last sentence of the last page may have just been deleted.
      if (list.items.length === 0 && page > 1) {
        list = await getSkillBuilderSentences(activeModuleId, {
          ...params,
          page: page - 1,
        });
      }

      setSentenceList(list);
    },
    [],
  );

  useEffect(() => {
    if (!initialModuleId) return;

    loadSentences(initialModuleId, 1).catch((error) => {
      toast.error(getErrorMessage(error));
    });
  }, [initialModuleId, loadSentences]);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingSentence(null);
    setItalianSentence("");
    setBengaliTranslation("");
  };

  const handleEdit = (sentence: SkillBuilderSentence) => {
    setEditingSentence(sentence);
    setItalianSentence(sentence.italianSentence);
    setBengaliTranslation(sentence.bengaliTranslation || "");
    setIsFormOpen(true);
  };

  const addSentence = async (italian: string, bengali: string) => {
    let activeModuleId = moduleId;

    if (!activeModuleId) {
      const createdModule = await openCareerTrackVideoModule(careerTrackId);
      activeModuleId = createdModule.id;
      setModuleId(activeModuleId);
    }

    // The app keeps this order, so a new sentence always goes last.
    const last = await getSkillBuilderSentences(activeModuleId, {
      page: 1,
      limit: 1,
      sortBy: "sortOrder",
      sortOrder: "DESC",
    });

    await createSkillBuilderSentence(activeModuleId, {
      italianSentence: italian,
      bengaliTranslation: bengali,
      sortOrder: (last.items[0]?.sortOrder || 0) + 1,
    });

    await loadSentences(
      activeModuleId,
      Math.ceil((last.totalItems + 1) / PAGE_SIZE),
    );
  };

  const handleSave = async () => {
    const italian = italianSentence.trim();
    const bengali = bengaliTranslation.trim();

    if (!italian || !bengali) {
      toast.error("Italian sentence and Bangla translation are required.");
      return;
    }

    try {
      setIsSaving(true);

      if (editingSentence) {
        await updateSkillBuilderSentence(editingSentence.id, {
          italianSentence: italian,
          bengaliTranslation: bengali,
          sortOrder: editingSentence.sortOrder,
        });
        await loadSentences(moduleId, sentenceList?.page || 1);
        toast.success("Sentence updated.");
        closeForm();
      } else {
        await addSentence(italian, bengali);
        toast.success("Sentence added.");
        setItalianSentence("");
        setBengaliTranslation("");
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (sentence: SkillBuilderSentence) => {
    try {
      setIsSaving(true);
      await deleteSkillBuilderSentence(sentence.id);
      if (editingSentence?.id === sentence.id) closeForm();
      await loadSentences(moduleId, sentenceList?.page || 1);
      toast.success("Sentence deleted.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handlePageChange = (page: number) => {
    loadSentences(moduleId, page).catch((error) => {
      toast.error(getErrorMessage(error));
    });
  };

  return (
    <div className="space-y-5">
      {isFormOpen ? (
        <div className="rounded-3xl border border-[#E7ECE6] p-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="videoSentenceItalian"
                className="mb-2 block text-sm font-medium text-[#66736B]"
              >
                ITALIAN SENTENCE
              </label>

              <textarea
                id="videoSentenceItalian"
                rows={3}
                value={italianSentence}
                maxLength={MAX_LENGTH}
                onChange={(event) => setItalianSentence(event.target.value)}
                className="w-full resize-none rounded-3xl bg-[#F3F5F1] px-6 py-4 text-sm outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="videoSentenceBangla"
                className="mb-2 block text-sm font-medium text-[#66736B]"
              >
                BANGLA TRANSLATION
              </label>

              <textarea
                id="videoSentenceBangla"
                rows={3}
                value={bengaliTranslation}
                maxLength={MAX_LENGTH}
                onChange={(event) => setBengaliTranslation(event.target.value)}
                className="w-full resize-none rounded-3xl bg-[#F3F5F1] px-6 py-4 text-sm outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-3">
            <Button variant="outline" disabled={isSaving} onClick={closeForm}>
              Cancel
            </Button>

            <Button disabled={isSaving} onClick={handleSave}>
              {isSaving
                ? "Saving..."
                : editingSentence
                  ? "Update Sentence"
                  : "Save Sentence"}
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          className="flex h-[72px] w-full items-center justify-center gap-3 rounded-3xl border border-dashed border-[#B7C5B8] bg-[#F7FAF6] text-[#7C857D] transition hover:bg-[#F1F5EF]"
        >
          <PlusCircle className="size-5" />
          <span className="text-base font-medium">Add Sentence</span>
        </button>
      )}

      {sentenceList && sentenceList.items.length > 0 ? (
        <>
          <ul className="space-y-3">
            {sentenceList.items.map((sentence, index) => (
              <li
                key={sentence.id}
                className="flex items-center gap-4 rounded-3xl bg-[#F7FAF6] px-5 py-4"
              >
                <span className="text-sm font-semibold text-[#006B3F]">
                  {(sentenceList.page - 1) * sentenceList.limit + index + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="break-words text-base text-[#202420]">
                    {sentence.italianSentence}
                  </p>
                  <p className="mt-1 break-words text-sm text-[#5F675F]">
                    {sentence.bengaliTranslation}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Edit sentence"
                  disabled={isSaving}
                  onClick={() => handleEdit(sentence)}
                >
                  <Pencil className="size-5 text-[#98A198]" />
                </button>

                <button
                  type="button"
                  aria-label="Delete sentence"
                  disabled={isSaving}
                  onClick={() => handleDelete(sentence)}
                >
                  <Trash2 className="size-5 text-[#98A198]" />
                </button>
              </li>
            ))}
          </ul>

          {sentenceList.totalPages > 1 ? (
            <SentenceBankPagination
              sentenceList={sentenceList}
              onPageChange={handlePageChange}
            />
          ) : null}
        </>
      ) : null}
    </div>
  );
}
