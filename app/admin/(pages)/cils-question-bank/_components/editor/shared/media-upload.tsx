"use client";

import { useState, type ReactNode } from "react";
import toast from "react-hot-toast";

import { MEDIA_ACCEPT, uploadSetFile, type SetMedia } from "@/service/cils-exam/question-set.service";
import type { SetFile } from "@/types/cils-exam/question-set.type";

import FilePicker from "./file-picker";

interface MediaUploadProps {
  media: SetMedia;
  className?: string;
  overClassName?: string;
  onUploaded: (file: SetFile) => void;
  trackUpload?: (upload: Promise<unknown>) => void;
  /** Gets the progress in percent, or null when nothing is uploading. */
  children: (progress: number | null) => ReactNode;
}

const MediaUpload = ({ media, onUploaded, trackUpload, children, ...style }: MediaUploadProps) => {
  const [progress, setProgress] = useState<number | null>(null);

  const upload = async (file: File) => {
    setProgress(0);
    try {
      onUploaded(await uploadSetFile(file, media, setProgress));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The file could not be uploaded.");
    }
    setProgress(null);
  };

  return (
    <FilePicker
      {...style}
      accept={MEDIA_ACCEPT[media]}
      disabled={progress !== null}
      onFile={(file) => {
        const running = upload(file);

        trackUpload?.(running);
      }}
    >
      {children(progress)}
    </FilePicker>
  );
};

export default MediaUpload;
