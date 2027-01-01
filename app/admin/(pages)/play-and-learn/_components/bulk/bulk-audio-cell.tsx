"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { AudioLines, CloudUpload, LoaderCircle, X } from "lucide-react";

import { uploadQuestionFile } from "@/service/play-and-learn/play-and-learn.service";
import type { QuestionFile } from "@/types/play-and-learn/question-bank.type";

interface BulkAudioCellProps {
  file?: QuestionFile;
  disabled: boolean;
  onUploadStart: () => void;
  onUploadEnd: () => void;
  onChange: (file: QuestionFile | null) => void;
}

const BulkAudioCell = ({ file, disabled, onUploadStart, onUploadEnd, onChange }: BulkAudioCellProps) => {
  const [progress, setProgress] = useState<number | null>(null);

  const upload = async (chosen?: File) => {
    if (!chosen || progress !== null || disabled) return;

    setProgress(0);
    onUploadStart();
    try {
      onChange(await uploadQuestionFile(chosen, "audio", setProgress));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The file could not be uploaded.");
    } finally {
      setProgress(null);
      onUploadEnd();
    }
  };

  if (file) {
    return (
      <div className="flex items-center gap-2 rounded-full border border-[#2B6C00] bg-[#EAFCE0] py-1 pl-1 pr-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E4F00] text-white">
          <AudioLines className="h-3 w-3" />
        </span>
        <span title={file.originalName} className="min-w-0 flex-1 truncate text-[11px] font-bold text-[#1A1C1C]">
          {file.originalName}
        </span>
        {file.durationSeconds !== null && (
          <span className="text-[10px] text-[#41493B]">{file.durationSeconds}s</span>
        )}
        <button type="button" aria-label="Remove audio" disabled={disabled} onClick={() => onChange(null)}>
          <X className="h-3 w-3 text-[#41493B]" />
        </button>
      </div>
    );
  }

  return (
    <label
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        void upload(event.dataTransfer.files[0]);
      }}
      className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-dashed border-[#C1C9B6] px-3 py-1 focus-within:border-[#1E4F00] hover:border-[#1E4F00]"
    >
      <input
        type="file"
        accept=".mp3,.wav,.m4a"
        disabled={disabled || progress !== null}
        className="sr-only"
        onChange={(event) => {
          void upload(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {progress === null ? (
        <CloudUpload className="h-3.5 w-3.5 text-[#1E4F00]" />
      ) : (
        <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[#1E4F00]" />
      )}
      <span className="text-[11px] font-semibold text-[#1A1C1C]">
        {progress === null ? "Drop audio or browse" : `Uploading ${progress}%`}
        <span className="block text-[10px] font-normal text-[#41493B]">.mp3, .wav, .m4a</span>
      </span>
    </label>
  );
};

export default BulkAudioCell;
