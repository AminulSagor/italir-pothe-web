"use client";

import { useRef } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";
import toast from "react-hot-toast";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

interface CourseThumbnailFieldProps {
  previewUrl: string;
  disabled?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
}

const CourseThumbnailField = ({
  previewUrl,
  disabled = false,
  onSelect,
  onRemove,
}: CourseThumbnailFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const openFilePicker = () => inputRef.current?.click();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Lets the same file be chosen again after it was removed.
    event.target.value = "";

    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error("Please choose a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      toast.error("The image must be 5 MB or smaller.");
      return;
    }

    onSelect(file);
  };

  return (
    <div>
      <p className="mb-2 text-xs font-bold text-[#202420]">
        Course Thumbnail{" "}
        <span className="font-normal text-black/55">(optional)</span>
      </p>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(",")}
        aria-label="Course thumbnail"
        disabled={disabled}
        onChange={handleFileChange}
        className="hidden"
      />

      {previewUrl ? (
        <div className="flex flex-wrap items-end gap-4">
          <img
            src={previewUrl}
            alt="Course thumbnail preview"
            className="aspect-[326/187] w-full max-w-sm rounded-3xl bg-[#EEF3EC] object-cover"
          />

          <div className="flex gap-2">
            <button
              type="button"
              disabled={disabled}
              onClick={openFilePicker}
              className="flex h-10 items-center gap-2 rounded-full bg-[#EEF3EC] px-5 text-sm font-semibold text-[#006B3F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Upload className="size-4" />
              Replace
            </button>

            <button
              type="button"
              disabled={disabled}
              onClick={onRemove}
              className="flex h-10 items-center gap-2 rounded-full bg-[#FFE1E1] px-5 text-sm font-semibold text-[#D00000] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Trash2 className="size-4" />
              Delete
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={openFilePicker}
          className="flex min-h-40 w-full flex-col items-center justify-center rounded-3xl border border-dashed border-[#AFC4B5] bg-[#F9FCF7] px-6 py-8 text-center transition hover:bg-[#F3F8F1] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#EEF3EC] text-[#6B776F]">
            <ImagePlus className="size-5" />
          </span>
          <span className="text-sm font-bold text-[#202420]">Upload image</span>
          <span className="mt-1 text-xs leading-5 text-[#66736B]">
            JPG, PNG or WebP, up to 5 MB. Best size: 1200 × 690 px.
          </span>
        </button>
      )}

      <p className="mt-2 text-xs text-black/55">
        Shown on the course card in the app after you save the course.
      </p>
    </div>
  );
};

export default CourseThumbnailField;
