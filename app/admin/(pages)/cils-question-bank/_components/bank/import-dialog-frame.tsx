"use client";

import type { ReactNode } from "react";
import { Download, FileSpreadsheet, TriangleAlert, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import Dialog from "@/components/UI/dialogs/dialog";

interface ImportDialogFrameProps {
  title: string;
  badge: string;
  description: string;
  headerAction?: ReactNode;
  error: string | null;
  isBusy: boolean;
  onDownloadSample: () => void;
  onClose: () => void;
  footer?: ReactNode;
  children: ReactNode;
}

/** Everything around the files and rows of an import. */
const ImportDialogFrame = ({
  title,
  badge,
  description,
  headerAction,
  error,
  isBusy,
  onDownloadSample,
  onClose,
  footer,
  children,
}: ImportDialogFrameProps) => {
  const close = () => {
    if (!isBusy) onClose();
  };

  return (
    <Dialog open onClose={close} size="2xl">
      <div className="flex items-start justify-between gap-3 border-b border-[#EEF1EE] pb-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2E5A12] text-white">
            <FileSpreadsheet className="h-5 w-5" />
          </span>
          <div>
            <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold text-[#202420]">
              {title}
              <ToneBadge tone="lime">{badge}</ToneBadge>
            </h2>
            <p className="text-xs text-[#657069]">{description}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {headerAction}
          <button
            type="button"
            aria-label="Close"
            disabled={isBusy}
            onClick={close}
            className="rounded-full border border-[#DDE3DD] p-1.5 hover:bg-[#F4F7F4] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-5">{children}</div>

      <button
        type="button"
        onClick={onDownloadSample}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#2E5A12] underline"
      >
        <Download className="h-3.5 w-3.5" />
        Download sample CSV
      </button>

      {error && (
        <div
          role="alert"
          className="mt-4 flex gap-2 rounded-2xl border border-[#F3B5B0] bg-[#FDE2E0] px-4 py-3 text-xs text-[#8A1C13]"
        >
          <TriangleAlert className="h-4 w-4 shrink-0" />
          <p className="whitespace-pre-line">{error}</p>
        </div>
      )}

      {footer && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1EE] pt-4">
          {footer}
        </div>
      )}
    </Dialog>
  );
};

export default ImportDialogFrame;
