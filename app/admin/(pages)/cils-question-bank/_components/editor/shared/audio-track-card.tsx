"use client";

import { CloudUpload, FileAudio, Play, Upload } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";

interface AudioTrackCardProps {
  title: string;
  fileName: string | null;
  durationLabel: string;
  onUpload: () => void;
}

const AudioTrackCard = ({ title, fileName, durationLabel, onUpload }: AudioTrackCardProps) => {
  return (
    <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
          <FileAudio className="h-4 w-4 text-[#2E5A12]" />
          {title}
        </p>
        <ToneBadge tone={fileName ? "lime" : "gray"}>
          {fileName ? durationLabel : "No audio uploaded"}
        </ToneBadge>
      </div>

      {fileName ? (
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white p-3">
          <button
            type="button"
            aria-label="Play audio"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2E5A12] text-white"
          >
            <Play className="h-4 w-4" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-[#202420]">{fileName}</p>
            <div className="mt-2 h-1.5 rounded-full bg-[#E4E9E4]">
              <div className="h-1.5 w-1/3 rounded-full bg-[#2E5A12]" />
            </div>
          </div>
          <button
            type="button"
            onClick={onUpload}
            className="inline-flex items-center gap-1 rounded-full border border-[#DDE3DD] px-3 py-1.5 text-[11px] font-bold uppercase"
          >
            <Upload className="h-3 w-3" />
            Upload
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onUpload}
          className="mt-3 flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-[#CFD8CF] bg-white px-4 py-8 text-center hover:border-[#2E5A12]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8F5A0] text-[#2E5A12]">
            <CloudUpload className="h-5 w-5" />
          </span>
          <span className="text-sm font-bold text-[#202420]">Drag & drop your master audio file here</span>
          <span className="text-[11px] text-[#657069]">MP3 · WAV · M4A · Max 50 MB</span>
          <span className="mt-1 rounded-full bg-[#2E5A12] px-4 py-1.5 text-xs font-bold text-white">
            Browse Audio File
          </span>
        </button>
      )}
    </div>
  );
};

export default AudioTrackCard;
