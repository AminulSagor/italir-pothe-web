"use client";

import { Pencil, PlusCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

import Button from "@/components/UI/buttons/button";

const MAX_LENGTH = 300;

export interface PendingSentence {
  italianSentence: string;
  bengaliTranslation: string;
}

export interface PendingSentences {
  items: PendingSentence[];
  /** What is typed in the form but not added to the list yet. */
  draft: PendingSentence;
}

const emptyDraft: PendingSentence = {
  italianSentence: "",
  bengaliTranslation: "",
};

export const emptyPendingSentences: PendingSentences = {
  items: [],
  draft: emptyDraft,
};

export const hasTypedSentence = ({ draft }: PendingSentences) =>
  Boolean(draft.italianSentence.trim() || draft.bengaliTranslation.trim());

export const TYPED_SENTENCE_MESSAGE =
  "Save or cancel the sentence you are typing first.";

export const UNSAVED_SENTENCES_MESSAGE =
  "Some sentences were not saved. Press save again to retry only those.";

/** Saves in order and returns the ones left over after a failure. */
export const savePendingSentences = async (
  items: PendingSentence[],
  save: (sentence: PendingSentence) => Promise<unknown>,
) => {
  for (let index = 0; index < items.length; index += 1) {
    try {
      await save(items[index]);
    } catch {
      return items.slice(index);
    }
  }

  return [];
};

interface PendingSentencesSectionProps {
  value: PendingSentences;
  disabled?: boolean;
  onChange: (value: PendingSentences) => void;
}

/** Sentences kept on the page until the item they belong to is saved. */
export default function PendingSentencesSection({
  value,
  disabled = false,
  onChange,
}: PendingSentencesSectionProps) {
  const { items, draft } = value;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingIndex(null);
    onChange({ items, draft: emptyDraft });
  };

  const handleSave = () => {
    const sentence = {
      italianSentence: draft.italianSentence.trim(),
      bengaliTranslation: draft.bengaliTranslation.trim(),
    };

    if (!sentence.italianSentence || !sentence.bengaliTranslation) {
      toast.error("Italian sentence and Bangla translation are required.");
      return;
    }

    if (editingIndex === null) {
      onChange({ items: [...items, sentence], draft: emptyDraft });
      return;
    }

    onChange({
      items: items.map((item, index) =>
        index === editingIndex ? sentence : item,
      ),
      draft: emptyDraft,
    });
    setIsFormOpen(false);
    setEditingIndex(null);
  };

  const handleDelete = (deletedIndex: number) => {
    onChange({
      items: items.filter((_, index) => index !== deletedIndex),
      draft,
    });
  };

  return (
    <div className="space-y-5">
      {isFormOpen ? (
        <div className="rounded-3xl border border-[#E7ECE6] p-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="pendingSentenceItalian"
                className="mb-2 block text-sm text-[#66736B]"
              >
                ITALIAN SENTENCE
              </label>

              <textarea
                id="pendingSentenceItalian"
                rows={3}
                value={draft.italianSentence}
                maxLength={MAX_LENGTH}
                disabled={disabled}
                onChange={(event) =>
                  onChange({
                    items,
                    draft: { ...draft, italianSentence: event.target.value },
                  })
                }
                className="w-full resize-none rounded-3xl bg-[#F3F5F1] px-6 py-4 text-sm outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="pendingSentenceBangla"
                className="mb-2 block text-sm text-[#66736B]"
              >
                BANGLA TRANSLATION
              </label>

              <textarea
                id="pendingSentenceBangla"
                rows={3}
                value={draft.bengaliTranslation}
                maxLength={MAX_LENGTH}
                disabled={disabled}
                onChange={(event) =>
                  onChange({
                    items,
                    draft: { ...draft, bengaliTranslation: event.target.value },
                  })
                }
                className="w-full resize-none rounded-3xl bg-[#F3F5F1] px-6 py-4 text-sm outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-3">
            <Button variant="outline" disabled={disabled} onClick={closeForm}>
              Cancel
            </Button>

            <Button disabled={disabled} onClick={handleSave}>
              {editingIndex === null ? "Save Sentence" : "Update Sentence"}
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsFormOpen(true)}
          className="flex h-[72px] w-full items-center justify-center gap-3 rounded-3xl border border-dashed border-[#B7C5B8] bg-[#F7FAF6] text-[#7C857D] transition hover:bg-[#F1F5EF]"
        >
          <PlusCircle className="size-5" />
          <span className="text-base font-medium">Add Sentence</span>
        </button>
      )}

      {items.length > 0 ? (
        <ul className="space-y-3">
          {items.map((sentence, index) => (
            <li
              key={index}
              className="flex items-center gap-4 rounded-3xl bg-[#F7FAF6] px-5 py-4"
            >
              <span className="text-sm font-semibold text-[#006B3F]">
                {index + 1}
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
                disabled={disabled || editingIndex !== null}
                onClick={() => {
                  setEditingIndex(index);
                  setIsFormOpen(true);
                  onChange({ items, draft: sentence });
                }}
              >
                <Pencil className="size-5 text-[#98A198]" />
              </button>

              <button
                type="button"
                aria-label="Delete sentence"
                // Deleting would move the sentence that is being edited.
                disabled={disabled || editingIndex !== null}
                onClick={() => handleDelete(index)}
              >
                <Trash2 className="size-5 text-[#98A198]" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
