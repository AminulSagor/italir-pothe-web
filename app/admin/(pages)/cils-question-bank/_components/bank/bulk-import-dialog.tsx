"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FileSpreadsheet, ListChecks, Upload, X } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import Dialog from "@/components/UI/dialogs/dialog";
import type { BulkImportConfig } from "@/types/cils-exam/question-bank.type";

import BulkImportDropzone from "./bulk-import-dropzone";
import BulkImportPreview from "./bulk-import-preview";

interface BulkImportDialogProps {
  open: boolean;
  config: BulkImportConfig;
  onClose: () => void;
}

const BulkImportDialog = ({ open, config, onClose }: BulkImportDialogProps) => {
  const [primaryUploaded, setPrimaryUploaded] = useState(false);
  const [secondaryUploaded, setSecondaryUploaded] = useState(false);

  const isReady = primaryUploaded && secondaryUploaded;
  const validCount = config.rows.filter((row) => row.status === "mapped").length;
  const reviewCount = config.rows.length - validCount;

  const close = () => {
    setPrimaryUploaded(false);
    setSecondaryUploaded(false);
    onClose();
  };

  const finalize = () => {
    toast.success(`${validCount} items imported`);
    close();
  };

  return (
    <Dialog open={open} onClose={close} size="2xl">
      <div className="flex items-start justify-between gap-3 border-b border-[#EEF1EE] pb-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2E5A12] text-white">
            <FileSpreadsheet className="h-5 w-5" />
          </span>
          <div>
            <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold text-[#202420]">
              {config.title}
              <ToneBadge tone="lime">{config.badge}</ToneBadge>
            </h2>
            <p className="text-xs text-[#657069]">{config.description}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="rounded-full border border-[#DDE3DD] p-1.5 hover:bg-[#F4F7F4]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <BulkImportDropzone
          {...config.primaryDrop}
          uploaded={primaryUploaded}
          onUpload={() => setPrimaryUploaded(true)}
          onClear={() => setPrimaryUploaded(false)}
        />
        <BulkImportDropzone
          {...config.secondaryDrop}
          uploaded={secondaryUploaded}
          onUpload={() => setSecondaryUploaded(true)}
          onClear={() => setSecondaryUploaded(false)}
        />
      </div>

      {isReady && (
        <div className="mt-5">
          <BulkImportPreview rows={config.rows} />
        </div>
      )}

      {isReady && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1EE] pt-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#202420]">
            <ListChecks className="h-4 w-4 text-[#2E5A12]" />
            {validCount} mapped items ready · {reviewCount} row needs review
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={close}
              className="h-9 rounded-full border border-[#DDE3DD] px-4 text-xs font-bold hover:bg-[#F4F7F4]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => toast.success("Mapping validated")}
              className="h-9 rounded-full bg-[#B5F27A] px-4 text-xs font-bold text-[#1F3D0C] hover:bg-[#A3E665]"
            >
              Validate Mapping
            </button>
            <button
              type="button"
              onClick={finalize}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#2E5A12] px-4 text-xs font-bold text-white hover:bg-[#244A0D]"
            >
              <Upload className="h-3.5 w-3.5" />
              Finalize Import ({validCount})
            </button>
          </div>
        </div>
      )}
    </Dialog>
  );
};

export default BulkImportDialog;
