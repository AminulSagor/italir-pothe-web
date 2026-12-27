"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CloudUpload, Play, X } from "lucide-react";

interface AudioBlockProps {
  label: string;
  fileName?: string;
  meta?: string;
  compact?: boolean;
}

const WAVE_BARS = [40, 70, 55, 90, 65, 80, 45, 75, 60, 85, 50, 70, 40, 65];

const AudioBlock = ({ label, fileName, meta, compact = false }: AudioBlockProps) => {
  const [file, setFile] = useState(fileName);

  if (!file) {
    return (
      <button
        type="button"
        onClick={() => {
          setFile("uploaded_clip_a2.mp3");
          toast.success("Audio attached");
        }}
        className={`flex w-full flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed border-[#CFD8CF] bg-[#FAFBFA] text-center hover:border-[#2E5A12] ${
          compact ? "px-3 py-4" : "px-4 py-7"
        }`}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8F5A0] text-[#2E5A12]">
          <CloudUpload className="h-4 w-4" />
        </span>
        <span className="text-xs font-bold text-[#202420]">{label}</span>
        <span className="text-[10px] text-[#657069]">MP3, WAV, or M4A up to 15 MB</span>
      </button>
    );
  }

  return (
    <div className="space-y-2">
      {!compact && (
        <div className="flex flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed border-[#CFD8CF] bg-[#FAFBFA] px-4 py-5 text-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8F5A0] text-[#2E5A12]">
            <CloudUpload className="h-4 w-4" />
          </span>
          <span className="text-xs font-bold text-[#202420]">{label}</span>
          <span className="text-[10px] text-[#657069]">MP3, WAV, or M4A up to 15 MB</span>
        </div>
      )}
      <div className="rounded-2xl bg-[#2E5A12] p-3 text-white">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-[#B5F27A]">
          <span className="truncate">{file}</span>
          {meta && <span className="shrink-0 pl-2 normal-case text-[#DDF3C9]">{meta}</span>}
        </div>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            aria-label="Play audio"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B5F27A] text-[#1F3D0C]"
          >
            <Play className="h-3.5 w-3.5" />
          </button>
          <span className="flex h-6 flex-1 items-center gap-0.5">
            {WAVE_BARS.map((height, index) => (
              <span
                key={index}
                className={`w-1 rounded-full ${index < 5 ? "bg-[#B5F27A]" : "bg-[#7FA85A]"}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </span>
          <button
            type="button"
            aria-label="Remove audio"
            onClick={() => setFile(undefined)}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#244A0D] text-[#DDF3C9] hover:bg-[#1F3D0C]"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AudioBlock;
