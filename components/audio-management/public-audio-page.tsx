"use client";

import {
  ChevronDown,
  Download,
  FileText,
  Pause,
  Play,
  QrCode,
  RotateCcw,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { getPublicAudioLesson } from "@/service/audio-management/audio-management.service";
import type { PublicAudioLesson } from "@/types/audio-management/audio-management.type";

const bengaliDigits = "০১২৩৪৫৬৭৮৯";

function formatLessonLabel(label: string): string {
  return label
    .trim()
    .replace(/^lesson\s+(?=[0-9০-৯])/i, "পাঠ ")
    .replace(/^([0-9০-৯]+)$/, "পাঠ $1")
    .replace(/[0-9]/g, (digit) => bengaliDigits.charAt(Number(digit)));
}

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
  const audioRef = useRef<HTMLAudioElement>(null);
  const downloadDialogRef = useRef<HTMLDialogElement>(null);
  const [record, setRecord] = useState<PublicAudioLesson | null | undefined>(undefined);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    let cancelled = false;
    void getPublicAudioLesson(slug)
      .then((found) => {
        if (cancelled) return;
        setRecord(found);
      })
      .catch(() => {
        if (!cancelled) setRecord(null);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const togglePlayback = (restart = false) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (restart) {
      audio.currentTime = 0;
      setCurrentTime(audio.currentTime);
    }
    if (restart || audio.paused) {
      void audio.play().catch(() => setIsPlaying(!audio.paused && !audio.ended));
    } else {
      audio.pause();
    }
  };

  const changeSpeed = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (audioRef.current) audioRef.current.playbackRate = nextSpeed;
  };

  const seekable = duration > 0;
  const progress = seekable ? Math.min(100, (currentTime / duration) * 100) : 0;
  const currentTimeLabel = formatTime(currentTime);
  const durationLabel = formatTime(duration);
  const playbackStatus = isPlaying ? "চলছে" : hasStarted ? "বিরতিতে" : "শুরু করুন";

  if (record === undefined) {
    return <div className="mx-auto min-h-[50vh] max-w-5xl px-4 py-20 text-center">Loading audio...</div>;
  }

  if (!record) {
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
    <section className="min-h-[calc(100svh-73px)] bg-[#F7F9F6] px-4 pt-6 pb-8 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div>
          <span className="inline-flex rounded-full bg-[#E3F4E0] px-4 py-1.5 text-base font-bold text-[#087C22]" lang="bn">
            {formatLessonLabel(record.lessonLabel)}
          </span>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight break-words tracking-tight text-[#063B1D] sm:text-5xl">
            {record.title}
          </h1>
          {record.bengaliTitle && (
            <p className="mt-1 text-xl font-semibold break-words text-[#707070] sm:text-2xl" lang="bn">
              {record.bengaliTitle}
            </p>
          )}
        </div>

        <audio
          onDurationChange={(event) => {
            const nextDuration = event.currentTarget.duration;
            setDuration(Number.isFinite(nextDuration) ? nextDuration : 0);
          }}
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
          onPlaying={() => {
            setHasStarted(true);
            setIsPlaying(true);
          }}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          preload="metadata"
          ref={audioRef}
          src={record.audioUrl}
        />

        <div className="mt-5 rounded-3xl border border-[#DDE5DE] bg-white p-4 shadow-[0_5px_18px_rgba(23,53,32,0.08)] sm:p-6">
          <div className="flex items-center gap-4">
            <button
              aria-label={isPlaying ? "অডিও বিরতি দিন" : "অডিও চালান"}
              className="grid size-16 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#09A628] to-[#086321] text-white transition hover:brightness-105 sm:size-20"
              onClick={() => togglePlayback()}
              type="button"
            >
              {isPlaying ? <Pause size={29} fill="currentColor" /> : <Play size={29} className="ml-1" fill="currentColor" />}
            </button>

            <div className="min-w-0">
              <p className="flex items-center gap-2 font-bold text-[#087C22]" lang="bn" role="status">
                {isPlaying && <span aria-hidden="true" className="size-2.5 rounded-full bg-[#23840B]" />}
                {playbackStatus}
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#17211D] tabular-nums sm:text-2xl">
                {currentTimeLabel} / {durationLabel}
              </p>
            </div>
          </div>

          <div className="relative mt-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full"
              style={{ background: `linear-gradient(to right, #23840B ${progress}%, #DCEBD9 ${progress}%)` }}
            />
            <input
              aria-label="অডিওর অগ্রগতি"
              aria-valuetext={`${currentTimeLabel} / ${durationLabel}`}
              className="relative block h-8 w-full cursor-pointer appearance-none rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087C22] disabled:cursor-default [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#23840B] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#23840B]"
              disabled={!seekable}
              max={duration || 1}
              min={0}
              onChange={(event) => {
                const audio = audioRef.current;
                if (!audio) return;
                audio.currentTime = event.currentTarget.valueAsNumber;
                setCurrentTime(audio.currentTime);
              }}
              step="0.1"
              type="range"
              value={Math.min(currentTime, duration)}
            />
          </div>

          <div aria-hidden="true" className="flex justify-between text-sm font-medium text-[#68716D] tabular-nums">
            <span>{currentTimeLabel}</span>
            <span>{durationLabel}</span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#E2E9E2] pt-3">
            <button
              className="inline-flex min-h-11 items-center gap-2 rounded-lg pr-2 font-bold text-[#087C22] transition hover:bg-[#F3FAF2]"
              lang="bn"
              onClick={() => togglePlayback(true)}
              type="button"
            >
              <RotateCcw aria-hidden="true" size={22} /> আবার শুনুন
            </button>
            <div className="relative shrink-0">
              <select
                aria-label="প্লেব্যাকের গতি"
                className="h-11 cursor-pointer appearance-none rounded-xl border border-[#CCE6CC] bg-[#F3FAF2] pr-9 pl-3 font-bold text-[#075D19]"
                onChange={(event) => changeSpeed(Number(event.target.value))}
                value={speed}
              >
                {[0.5, 0.75, 1, 1.25, 1.5, 2].map((value) => (
                  <option key={value} value={value}>{value}×</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#075D19]" size={16} />
            </div>
          </div>
        </div>

        <button
          aria-controls="audio-transcript"
          aria-expanded={showTranscript}
          className={`mt-5 flex min-h-14 w-full items-center justify-center gap-3 border px-4 py-3 text-lg font-bold transition ${showTranscript ? "rounded-full border-[#087C22] bg-[#F3FAF2] text-[#087C22]" : "rounded-2xl border-[#006B3F] bg-[#006B3F] text-white hover:bg-[#075C36]"}`}
          lang="bn"
          onClick={() => setShowTranscript((current) => !current)}
          type="button"
        >
          <FileText aria-hidden="true" size={24} /> {showTranscript ? "ট্রান্সক্রিপ্ট লুকান" : "ট্রান্সক্রিপ্ট দেখুন"}
        </button>

        <div hidden={!showTranscript} id="audio-transcript">
          <div className="mt-3 grid gap-3">
            <article className="rounded-2xl border border-[#CBE5CC] bg-[#F3F8F2] p-3 sm:p-4">
              <h2 className="inline-flex rounded-full bg-[#DFF2DC] px-3 py-1 font-bold text-[#087C22]">Transcript (Italian)</h2>
              <p className="mt-1 text-base leading-relaxed break-words whitespace-pre-line text-[#202020] sm:rounded-xl sm:bg-[#E9F3E8] sm:px-4 sm:py-2" lang="it">{record.transcript}</p>
            </article>
            <article className="rounded-2xl border border-[#CBE5CC] bg-[#F3F8F2] p-3 sm:p-4">
              <h2 className="inline-flex rounded-full bg-[#DFF2DC] px-3 py-1 font-bold text-[#087C22]">Translation (Bengali)</h2>
              <p className="mt-1 text-base leading-relaxed break-words whitespace-pre-line text-[#202020] sm:rounded-xl sm:bg-[#E9F3E8] sm:px-4 sm:py-2" lang="bn">{record.translation}</p>
            </article>
          </div>
        </div>

        <div className="mt-5 flex justify-center">
          <button
            aria-haspopup="dialog"
            className="inline-flex min-h-14 w-full max-w-sm items-center justify-center gap-3 rounded-full border border-[#B9DCB4] bg-[#E3F4E0] px-4 py-3 text-lg font-bold text-[#087C22] transition hover:bg-[#D6EFD2]"
            lang="bn"
            onClick={() => downloadDialogRef.current?.showModal()}
            type="button"
          >
            <Download aria-hidden="true" size={24} /> অ্যাপ ডাউনলোড
          </button>
        </div>

        <dialog
          aria-describedby="audio-download-description"
          aria-labelledby="audio-download-title"
          className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-md overflow-auto rounded-3xl border border-[#DCE7E0] bg-white p-0 text-[#17211D] shadow-xl backdrop:bg-black/45"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          ref={downloadDialogRef}
        >
          <div className="relative p-5 pt-12 text-center sm:p-6 sm:pt-12">
            <button
              aria-label="বন্ধ করুন"
              className="absolute top-2 right-2 grid size-10 place-items-center rounded-full text-[#087C22] hover:bg-[#EFF7EE]"
              lang="bn"
              onClick={() => downloadDialogRef.current?.close()}
              type="button"
            >
              <X aria-hidden="true" size={22} />
            </button>
            <h2 className="text-2xl font-extrabold text-[#063B1D]" id="audio-download-title" lang="bn">অ্যাপ ডাউনলোড করুন</h2>
            <p className="mt-2 text-[#68716D]" id="audio-download-description" lang="bn">আপনার ডিভাইস অনুযায়ী অ্যাপটি ডাউনলোড করুন।</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <DownloadAppButton className="w-full" />
              <DownloadAppButton className="w-full" store="app-store" />
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
