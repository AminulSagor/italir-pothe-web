"use client";

import { ArrowLeftRight, CircleCheck, FileUp, LoaderCircle, X, type LucideIcon } from "lucide-react";

import FilePicker from "../editor/shared/file-picker";

interface BulkImportDropzoneProps {
  title: string;
  formats: string;
  accept: string;
  icon?: LucideIcon;
  /** The chosen file, or null when there is none yet. */
  file: { name: string; meta: string } | null;
  /** Shown while the file is read or uploaded. */
  busyLabel: string | null;
  onFile: (file: File) => void;
  onClear: () => void;
}

const ACTION_CLASSES =
  "inline-flex items-center gap-1 rounded-full border border-[#DDE3DD] bg-white px-2.5 py-1 text-[11px] font-semibold";

const BulkImportDropzone = ({
  title,
  formats,
  accept,
  icon: Icon = FileUp,
  file,
  busyLabel,
  onFile,
  onClear,
}: BulkImportDropzoneProps) => {
  if (file && !busyLabel) {
    return (
      <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#B5E38C] bg-[#EEF9E4] p-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#2E5A12]">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#202420]">{file.name}</p>
            <p className="text-[11px] text-[#657069]">{file.meta}</p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#B5F27A] px-2 py-0.5 text-[10px] font-bold text-[#1F3D0C]">
              <CircleCheck className="h-3 w-3" />
              Uploaded
            </span>
          </div>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <FilePicker accept={accept} onFile={onFile} className={ACTION_CLASSES}>
            <ArrowLeftRight className="h-3 w-3" />
            Replace
          </FilePicker>
          <button type="button" onClick={onClear} className={ACTION_CLASSES}>
            <X className="h-3 w-3" />
            Clear
          </button>
        </div>
      </div>
    );
  }

  return (
    <FilePicker
      accept={accept}
      disabled={busyLabel !== null}
      onFile={onFile}
      className="flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#CFD8CF] bg-[#F7F9F6] px-4 py-8 text-center transition hover:border-[#2E5A12]"
      overClassName="border-[#2E5A12] bg-[#EEF9E4]"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8F5A0] text-[#2E5A12]">
        {busyLabel ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <Icon className="h-5 w-5" />}
      </span>
      <span className="text-sm font-bold text-[#202420]">{busyLabel ?? title}</span>
      <span className="text-[11px] text-[#657069]">
        or <span className="font-bold text-[#2E5A12] underline">browse files</span> · {formats}
      </span>
    </FilePicker>
  );
};

export default BulkImportDropzone;
