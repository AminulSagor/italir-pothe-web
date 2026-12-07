"use client";

/* eslint-disable react-hooks/set-state-in-effect -- browser storage hydration is an external-system synchronization */

import {
  ArrowLeft,
  FileText,
  Pause,
  Play,
  QrCode,
  RotateCcw,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import type { ManagedAudio } from "@/types/audio-management/audio-management.type";
import {
  getStoredAudioUrl,
  loadManagedAudio,
} from "@/utils/audio-management-storage";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

interface PublicAudioPageProps {
  slug: string;
}

export function PublicAudioPage({ slug }: PublicAudioPageProps) {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [record, setRecord] = useState<ManagedAudio | null | undefined>(undefined);
  const [audioSource, setAudioSource] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const found = loadManagedAudio().find((item) => item.slug === slug) ?? null;
    setRecord(found);
    if (!found) return;

    let objectUrl: string | null = null;
    if (found.hasCustomAudio) {
      void getStoredAudioUrl(found.id).then((url) => {
        objectUrl = url;
        setAudioSource(url ?? found.audioUrl);
      });
    } else {
      setAudioSource(found.audioUrl);
    }

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [slug]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) await audio.play();
    else audio.pause();
  };

  const changeSpeed = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (audioRef.current) audioRef.current.playbackRate = nextSpeed;
  };

  if (record === undefined) {
    return <div className="mx-auto min-h-[50vh] max-w-5xl px-4 py-20 text-center">Loading audio...</div>;
  }

  if (!record || record.status !== "published" || !record.isPublic) {
    return (
      <section className="mx-auto flex min-h-[55vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-[#EAF5E8] text-[#087C22]">
          <QrCode size={30} />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold text-[#063B1D]">Audio unavailable</h1>
        <p className="mt-3 text-[#68716D]">This audio link is private, unpublished, or no longer available.</p>
      </section>
    );
  }

  return (
    <section className="bg-white px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-5xl">
        <button
          aria-label="Go back"
          className="grid size-11 place-items-center rounded-full text-[#087C22] transition hover:bg-[#EFF7EE]"
          onClick={() => router.back()}
          type="button"
        >
          <ArrowLeft size={28} />
        </button>

        <div className="mt-3 flex justify-center">
          <span className="inline-flex items-center gap-3 rounded-full bg-[#E3F4E0] px-5 py-3 text-base font-extrabold text-[#087C22] sm:text-lg">
            <QrCode size={24} /> Scanned from QR
          </span>
        </div>

        <div className="mt-8">
          <span className="inline-flex rounded-full bg-[#E3F4E0] px-4 py-2 text-base font-extrabold text-[#087C22]">
            {record.lessonLabel}
          </span>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-[-0.035em] text-[#063B1D] sm:text-5xl">
            {record.title}
          </h1>
          <p className="mt-1 text-2xl font-bold text-[#707070] sm:text-3xl">{record.bengaliTitle}</p>
        </div>

        <audio
          onDurationChange={(event) => setDuration(event.currentTarget.duration)}
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          preload="metadata"
          ref={audioRef}
          src={audioSource}
        />

        <div className="mt-9 rounded-[1.4rem] bg-[#F0F7F0] p-4 sm:flex sm:items-center sm:gap-5 sm:p-6">
          <div className="flex items-center gap-4">
            <button
              aria-label={isPlaying ? "Pause audio" : "Play audio"}
              className="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#079A19] to-[#086214] text-white shadow-lg transition hover:scale-[1.03]"
              onClick={() => void togglePlayback()}
              type="button"
            >
              {isPlaying ? <Pause fill="currentColor" /> : <Play className="ml-1" fill="currentColor" />}
            </button>

            <div className="min-w-0 flex-1 sm:hidden">
              <p className="font-extrabold text-[#222]">{formatTime(currentTime)} / {formatTime(duration)}</p>
              <input
                aria-label="Audio progress"
                className="mt-2 w-full accent-[#099B17]"
                max={duration || 1}
                min={0}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setCurrentTime(next);
                  if (audioRef.current) audioRef.current.currentTime = next;
                }}
                step="0.1"
                type="range"
                value={currentTime}
              />
            </div>
          </div>

          <div className="mt-4 min-w-0 flex-1 sm:mt-0">
            <p className="hidden font-extrabold text-[#222] sm:block">{formatTime(currentTime)} / {formatTime(duration)}</p>
            <input
              aria-label="Audio progress"
              className="mt-2 hidden w-full accent-[#099B17] sm:block"
              max={duration || 1}
              min={0}
              onChange={(event) => {
                const next = Number(event.target.value);
                setCurrentTime(next);
                if (audioRef.current) audioRef.current.currentTime = next;
              }}
              step="0.1"
              type="range"
              value={currentTime}
            />
          </div>

          <div className="mt-4 flex items-center justify-end gap-3 sm:mt-0">
            <button
              aria-label="Restart audio"
              className="grid size-12 place-items-center rounded-full border border-white bg-white text-[#087C22] shadow-sm transition hover:border-[#099B17] hover:bg-[#F3FAF2]"
              onClick={() => {
                const audio = audioRef.current;
                if (!audio) return;
                audio.currentTime = 0;
                setCurrentTime(0);
                void audio.play();
              }}
              type="button"
            >
              <RotateCcw size={23} />
            </button>
            <select
              aria-label="Playback speed"
              className="h-12 rounded-full border-0 bg-white px-4 font-extrabold text-[#075D19] shadow-sm outline-none"
              onChange={(event) => changeSpeed(Number(event.target.value))}
              value={speed}
            >
              {[0.5, 0.75, 1, 1.25, 1.5, 2].map((value) => (
                <option key={value} value={value}>{value}×</option>
              ))}
            </select>
          </div>
        </div>

        <button
          className={`mt-5 flex w-full items-center justify-center gap-3 rounded-[1.25rem] border-2 border-[#078119] px-5 py-4 text-lg font-extrabold transition ${showTranscript ? "bg-white text-[#087C22]" : "bg-gradient-to-r from-[#188D12] to-[#087B0C] text-white"}`}
          onClick={() => setShowTranscript((current) => !current)}
          type="button"
        >
          <FileText size={26} /> {showTranscript ? "Transcript লুকান" : "Transcript দেখুন"}
        </button>

        {showTranscript && (
          <div className="mt-6 grid gap-5">
            <article className="rounded-[1.25rem] border border-[#CBE5CC] bg-[#F6FAF5] p-5 sm:p-6">
              <h2 className="inline-flex rounded-full bg-[#DFF2DC] px-4 py-2 text-lg font-extrabold text-[#087C22]">Transcript (Italian)</h2>
              <p className="mt-4 whitespace-pre-line text-lg leading-8 text-[#202020]">{record.transcript}</p>
            </article>
            <article className="rounded-[1.25rem] border border-[#CBE5CC] bg-[#F6FAF5] p-5 sm:p-6">
              <h2 className="inline-flex rounded-full bg-[#DFF2DC] px-4 py-2 text-lg font-extrabold text-[#087C22]">Translation (Bengali)</h2>
              <p className="mt-4 whitespace-pre-line text-lg leading-9 text-[#202020]">{record.translation}</p>
            </article>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <DownloadAppButton className="w-full sm:w-auto" size="lg" />
          <DownloadAppButton className="w-full sm:w-auto" size="lg" store="app-store" />
        </div>
      </div>
    </section>
  );
}
