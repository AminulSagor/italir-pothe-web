"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { Pause, Play } from "lucide-react";

import type { SetFile } from "@/types/cils-exam/question-set.type";

import { formatClock } from "../../../_utils/clock.util";

const AudioPlayer = ({ file }: { file: SetFile }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [length, setLength] = useState(file.durationSeconds ?? 0);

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
    <>
      <audio
        ref={audioRef}
        src={file.url}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={({ currentTarget }) => setSeconds(currentTarget.currentTime)}
        onLoadedMetadata={({ currentTarget }) => {
          if (Number.isFinite(currentTarget.duration)) setLength(currentTarget.duration);
        }}
      />
      <button
        type="button"
        aria-label={isPlaying ? "Pause audio" : "Play audio"}
        onClick={toggle}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2E5A12] text-white"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <div className="min-w-0 flex-1">
        <p className="flex items-center justify-between gap-2 text-xs font-bold text-[#202420]">
          <span className="truncate">{file.originalName}</span>
          <span className="shrink-0 tabular-nums text-[#657069]">
            {formatClock(seconds)} / {formatClock(length)}
          </span>
        </p>
        <input
          type="range"
          aria-label="Place in the audio"
          min={0}
          max={length || 1}
          step={0.1}
          value={Math.min(seconds, length || 1)}
          onChange={(event) => {
            if (audioRef.current) audioRef.current.currentTime = Number(event.target.value);
            setSeconds(Number(event.target.value));
          }}
          className="mt-1 h-1.5 w-full cursor-pointer accent-[#2E5A12]"
        />
      </div>
    </>
  );
};

export default AudioPlayer;
