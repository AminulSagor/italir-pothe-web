"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { CloudUpload, FileAudio, LoaderCircle, Pause, Play, Upload } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import { MEDIA_LIMITS } from "@/service/cils-exam/question-set.service";
import type { ListeningContent, SetFile } from "@/types/cils-exam/question-set.type";

import { useSetForm } from "../../../_hooks/use-set-form";
import { formatClock } from "../../../_utils/clock.util";
import MediaUpload from "./media-upload";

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

const AudioTrackCard = ({ title }: { title: string }) => {
  const { content, update, files, addFile, trackUpload } = useSetForm<ListeningContent>();
  const { audioFileId } = content;
  const file = audioFileId ? files[audioFileId] : undefined;

  const attach = (uploaded: SetFile) => {
    addFile(uploaded);
    update((current) => ({ ...current, audioFileId: uploaded.fileId }));
  };

  return (
    <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
          <FileAudio className="h-4 w-4 text-[#2E5A12]" />
          {title}
        </p>
        <ToneBadge tone={file ? "lime" : "gray"}>
          {file ? file.originalName.split(".").pop() : "No audio uploaded"}
        </ToneBadge>
      </div>

      {file ? (
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-white p-3">
          <AudioPlayer key={file.fileId} file={file} />
          <MediaUpload
            media="audio"
            onUploaded={attach}
            trackUpload={trackUpload}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 py-1.5 text-[11px] font-bold uppercase hover:bg-[#F4F7F4]"
          >
            {(progress) => (
              <>
                <Upload className="h-3 w-3" />
                {progress === null ? "Replace" : `${progress}%`}
              </>
            )}
          </MediaUpload>
        </div>
      ) : (
        <>
          <MediaUpload
            media="audio"
            onUploaded={attach}
            trackUpload={trackUpload}
            className="mt-3 flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-[#CFD8CF] bg-white px-4 py-8 text-center hover:border-[#2E5A12]"
            overClassName="border-[#2E5A12] bg-[#EEF9E4]"
          >
            {(progress) => (
              <>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8F5A0] text-[#2E5A12]">
                  {progress === null ? (
                    <CloudUpload className="h-5 w-5" />
                  ) : (
                    <LoaderCircle className="h-5 w-5 animate-spin" />
                  )}
                </span>
                <span className="text-sm font-bold text-[#202420]">
                  {progress === null ? "Drag & drop your master audio file here" : `Uploading ${progress}%`}
                </span>
                <span className="text-[11px] text-[#657069]">{MEDIA_LIMITS.audio}</span>
                <span className="mt-1 rounded-full bg-[#2E5A12] px-4 py-1.5 text-xs font-bold text-white">
                  Browse Audio File
                </span>
              </>
            )}
          </MediaUpload>
          {audioFileId && (
            <p className="mt-2 text-[11px] font-bold text-[#B42318]">The saved audio is gone. Upload it again.</p>
          )}
        </>
      )}
    </div>
  );
};

export default AudioTrackCard;
