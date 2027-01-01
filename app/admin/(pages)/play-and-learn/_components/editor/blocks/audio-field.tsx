"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { Pause, Play, X } from "lucide-react";

import type { QuestionFile } from "@/types/play-and-learn/question-bank.type";

import { useQuestionForm } from "../../../_hooks/use-question-form";
import DropZone from "./drop-zone";

const WAVE_BARS = [40, 70, 55, 90, 65, 80, 45, 75, 60, 85, 50, 70, 40, 65];

const formatDuration = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

const AudioPlayer = ({ file, onRemove }: { file: QuestionFile; onRemove: () => void }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [played, setPlayed] = useState(0);

  const toggle = async () => {
    const audio = audioRef.current;

    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      toast.error("This audio could not be played.");
    }
  };

  return (
    <div className="rounded-2xl border-b-4 border-[#1E4F00] bg-[#2B6C00] p-3 text-white">
      <audio
        ref={audioRef}
        src={file.url}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setPlayed(0)}
        onTimeUpdate={({ currentTarget }) =>
          setPlayed(currentTarget.duration ? currentTarget.currentTime / currentTarget.duration : 0)
        }
      />
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#ADF683]">
        <span className="truncate">{file.originalName}</span>
        {file.durationSeconds !== null && <span className="shrink-0">{formatDuration(file.durationSeconds)}</span>}
      </div>
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          aria-label={isPlaying ? "Pause audio" : "Play audio"}
          onClick={toggle}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#84FB42] text-[#1E4F00]"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <span aria-hidden className="flex h-6 flex-1 items-center gap-1">
          {WAVE_BARS.map((height, index) => (
            <span
              key={index}
              className={`w-1 rounded-full ${index < played * WAVE_BARS.length ? "bg-white" : "bg-[#84FB42]"}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </span>
        <button
          type="button"
          aria-label="Remove audio"
          onClick={onRemove}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1E4F00] text-white hover:bg-[#082100]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

interface AudioFieldProps {
  fileId: string | null;
  label: string;
  compact?: boolean;
  onChange: (fileId: string | null) => void;
}

const AudioField = ({ fileId, label, compact = false, onChange }: AudioFieldProps) => {
  const { files } = useQuestionForm();
  const file = fileId ? files[fileId] : undefined;

  return (
    <div className="space-y-3">
      {!(compact && file) && <DropZone media="audio" label={label} compact={compact} onUploaded={onChange} />}
      {file && <AudioPlayer key={file.fileId} file={file} onRemove={() => onChange(null)} />}
      {fileId && !file && <p className="text-[11px] font-bold text-[#B42318]">The saved audio is gone. Upload it again.</p>}
    </div>
  );
};

export default AudioField;
