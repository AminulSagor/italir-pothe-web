"use client";

import { Pencil, PlusCircle, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import Button from "@/components/UI/buttons/button";
import {
  createSurvivalSentence,
  deleteSurvivalSentence,
  getSurvivalSentences,
  updateSurvivalSentence,
} from "@/service/survival-italian/survival-italian.service";
import type {
  SurvivalSentence,
  SurvivalSentenceListResponse,
} from "@/types/survival-italian/survival-italian.type";

import SentenceBankPagination from "../../../skill-builder-manager/module-sentence-bank-builder/_components/sentence-bank-pagination";

const PAGE_SIZE = 10;
const MAX_LENGTH = 300;

interface SurvivalSentencesSectionProps {
  /** A situation's id, or the main introduction video's id. */
  situationId: string;
}

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
};

/** Sentences are saved right away, separately from the rest of the pop-up. */
export default function SurvivalSentencesSection({
  situationId,
}: SurvivalSentencesSectionProps) {
  const [sentenceList, setSentenceList] =
    useState<SurvivalSentenceListResponse | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSentence, setEditingSentence] =
    useState<SurvivalSentence | null>(null);
  const [italianSentence, setItalianSentence] = useState("");
  const [bengaliTranslation, setBengaliTranslation] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const loadSentences = useCallback(
    async (page: number) => {
      let list = await getSurvivalSentences(situationId, page, PAGE_SIZE);

      // The last sentence of the last page may have just been deleted.
      if (list.items.length === 0 && page > 1) {
        list = await getSurvivalSentences(situationId, page - 1, PAGE_SIZE);
      }

      setSentenceList(list);
    },
    [situationId],
  );

  useEffect(() => {
    loadSentences(1).catch((error) => {
      toast.error(getErrorMessage(error));
    });
  }, [loadSentences]);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingSentence(null);
    setItalianSentence("");
    setBengaliTranslation("");
  };

  const handleEdit = (sentence: SurvivalSentence) => {
    setEditingSentence(sentence);
    setItalianSentence(sentence.italianSentence);
    setBengaliTranslation(sentence.bengaliTranslation);
    setIsFormOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      italianSentence: italianSentence.trim(),
      bengaliTranslation: bengaliTranslation.trim(),
    };

    if (!payload.italianSentence || !payload.bengaliTranslation) {
      toast.error("Italian sentence and Bangla translation are required.");
      return;
    }

    try {
      setIsSaving(true);

      if (editingSentence) {
        await updateSurvivalSentence(editingSentence.id, payload);
        toast.success("Sentence updated.");
        closeForm();
        await loadSentences(sentenceList?.page || 1);
      } else {
        await createSurvivalSentence(situationId, payload);
        toast.success("Sentence added.");
        setItalianSentence("");
        setBengaliTranslation("");
        // A new sentence goes last, so show the last page.
        await loadSentences(
          Math.ceil(((sentenceList?.totalItems || 0) + 1) / PAGE_SIZE),
        );
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (sentence: SurvivalSentence) => {
    try {
      setIsSaving(true);
      await deleteSurvivalSentence(sentence.id);
      if (editingSentence?.id === sentence.id) closeForm();
      toast.success("Sentence deleted.");
      await loadSentences(sentenceList?.page || 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handlePageChange = (page: number) => {
    loadSentences(page).catch((error) => {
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
                htmlFor="survivalSentenceItalian"
                className="mb-2 block text-sm text-[#66736B]"
              >
                ITALIAN SENTENCE
              </label>

              <textarea
                id="survivalSentenceItalian"
                rows={3}
                value={italianSentence}
                maxLength={MAX_LENGTH}
                onChange={(event) => setItalianSentence(event.target.value)}
                className="w-full resize-none rounded-3xl bg-[#F3F5F1] px-6 py-4 text-sm outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="survivalSentenceBangla"
                className="mb-2 block text-sm text-[#66736B]"
              >
                BANGLA TRANSLATION
              </label>

              <textarea
                id="survivalSentenceBangla"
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
              sentenceList={{ ...sentenceList, items: [] }}
              onPageChange={handlePageChange}
            />
          ) : null}
        </>
      ) : null}
    </div>
  );
}
