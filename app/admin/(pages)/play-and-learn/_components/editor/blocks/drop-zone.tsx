"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import toast from "react-hot-toast";
import { CloudUpload, ImagePlus, LoaderCircle } from "lucide-react";

import { uploadQuestionFile } from "@/service/play-and-learn/play-and-learn.service";

import { useQuestionForm } from "../../../_hooks/use-question-form";

interface DropZoneProps {
  media: "audio" | "image";
  label: string;
  compact?: boolean;
  onUploaded: (fileId: string) => void;
}

const ACCEPT = { audio: ".mp3,.wav,.m4a", image: ".png,.jpg,.jpeg,.webp" };
const LIMITS = { audio: "MP3, WAV, or M4A up to 15 MB", image: "PNG, JPG, or WEBP up to 5 MB" };

const DropZone = ({ media, label, compact = false, onUploaded }: DropZoneProps) => {
  const { addFile, trackUpload } = useQuestionForm();
  const [progress, setProgress] = useState<number | null>(null);
  const [isOver, setIsOver] = useState(false);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const Icon = media === "audio" ? CloudUpload : ImagePlus;
  const isUploading = progress !== null;

  const upload = async (file: File) => {
    setProgress(0);
    try {
      const uploaded = await uploadQuestionFile(file, media, setProgress);

      if (!isMounted.current) return;
      addFile(uploaded);
      onUploaded(uploaded.fileId);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The file could not be uploaded.");
    } finally {
      setProgress(null);
    }
  };

  const start = (file?: File) => {
    if (file && !isUploading) trackUpload(upload(file));
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsOver(false);
    start(event.dataTransfer.files[0]);
  };

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
      className={`flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed text-center focus-within:border-[#1E4F00] hover:border-[#1E4F00] ${
        isOver ? "border-[#1E4F00] bg-[#EAFCE0]" : "border-[#C1C9B6] bg-[#FAFBFA]"
      } ${compact ? "px-3 py-4" : "px-4 py-6"}`}
    >
      <input
        type="file"
        accept={ACCEPT[media]}
        disabled={isUploading}
        className="sr-only"
        onChange={(event) => {
          start(event.target.files?.[0]);
          // Lets the same file be chosen again after an error.
          event.target.value = "";
        }}
      />
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ADF683] text-[#1E4F00]">
        {isUploading ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <Icon className="h-5 w-5" />}
      </span>
      <span className="text-xs font-bold text-[#1A1C1C]">{isUploading ? `Uploading ${progress}%` : label}</span>
      <span className="text-[11px] text-[#41493B]">{LIMITS[media]}</span>
    </label>
  );
};

export default DropZone;
