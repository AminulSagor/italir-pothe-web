"use client";

import { X } from "lucide-react";

import { useQuestionForm } from "../../../_hooks/use-question-form";
import DropZone from "./drop-zone";

interface ImageFieldProps {
  fileId: string | null;
  label: string;
  compact?: boolean;
  onChange: (fileId: string | null) => void;
}

const ImageField = ({ fileId, label, compact = false, onChange }: ImageFieldProps) => {
  const { files } = useQuestionForm();
  const file = fileId ? files[fileId] : undefined;

  if (!file) {
    return (
      <div className="space-y-2">
        <DropZone media="image" label={label} compact={compact} onUploaded={onChange} />
        {fileId && <p className="text-[11px] font-bold text-[#B42318]">The saved image is gone. Upload it again.</p>}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#C1C9B6] bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element -- a local or short-lived signed link */}
      <img src={file.url} alt="" className={`w-full object-cover ${compact ? "h-28" : "h-48"}`} />
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <span className="truncate text-xs font-bold text-[#1A1C1C]">{file.originalName}</span>
        <button
          type="button"
          aria-label="Remove image"
          onClick={() => onChange(null)}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C1C9B6] hover:bg-[#FDE2E0] hover:text-[#B42318]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default ImageField;
