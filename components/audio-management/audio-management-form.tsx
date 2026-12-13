"use client";

/* eslint-disable react-hooks/set-state-in-effect -- API hydration and browser origin synchronization */

import {
  ArrowLeft,
  Download,
  FileText,
  Info,
  Pause,
  Play,
  QrCode,
  RefreshCw,
  Send,
  UploadCloud,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";

import { AudioQrCode, downloadQrCode } from "@/components/audio-management/audio-qr-code";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";
import {
  createAudioLesson,
  getAdminAudioLesson,
  getAdminAudioPreviewUrl,
  listAudioGroupNames,
  updateAudioLesson,
} from "@/service/audio-management/audio-management.service";
import type { ManagedAudio } from "@/types/audio-management/audio-management.type";

interface AudioManagementFormProps {
  slug?: string;
}

const formatDuration = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

const formatBytes = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const slugifyTitle = (value: string) =>
  value
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "audio";

function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve) => {
    const source = URL.createObjectURL(file);
    const audio = new Audio(source);
    audio.onloadedmetadata = () => {
      resolve(Math.round(audio.duration));
      URL.revokeObjectURL(source);
    };
    audio.onerror = () => {
      resolve(0);
      URL.revokeObjectURL(source);
    };
  });
}

export function AudioManagementForm({ slug }: AudioManagementFormProps) {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [record, setRecord] = useState<ManagedAudio | null>(null);
  const [title, setTitle] = useState("");
  const [groupName, setGroupName] = useState("");
  const [groupNames, setGroupNames] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [transcript, setTranscript] = useState("");
  const [translation, setTranslation] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [audioSource, setAudioSource] = useState("");
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [siteOrigin, setSiteOrigin] = useState(PUBLIC_SITE_CONFIG.siteUrl);

  useEffect(() => {
    let cancelled = false;
    void listAudioGroupNames()
      .then((names) => {
        if (!cancelled) setGroupNames(names);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          toast.error(error instanceof Error ? error.message : "Audio groups could not be loaded.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setSiteOrigin(window.location.origin);
    if (!slug) {
      setIsReady(true);
      return;
    }

    let cancelled = false;
    const load = async () => {
      try {
        const [found, preview] = await Promise.all([
          getAdminAudioLesson(slug),
          getAdminAudioPreviewUrl(slug),
        ]);
        if (cancelled) return;
        setRecord(found);
        setTitle(found.title);
        setGroupName(found.groupName ?? "");
        setDescription(found.description ?? "");
        setTranscript(found.transcript ?? "");
        setTranslation(found.translation ?? "");
        setIsPublic(found.isPublic);
        setDuration(found.durationSeconds);
        setAudioSource(preview.url);
      } catch (error) {
        if (cancelled) return;
        setLoadFailed(true);
        toast.error(error instanceof Error ? error.message : "Audio could not be loaded.");
      } finally {
        if (!cancelled) setIsReady(true);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const generatedSlug = useMemo(() => record?.slug ?? slugifyTitle(title), [record?.slug, title]);
  const publicUrl = record?.publicPageUrl ?? `${siteOrigin}/audio/${generatedSlug}`;

  const handleFile = async (nextFile: File | null) => {
    if (!nextFile) return;
    if (!nextFile.type.startsWith("audio/")) {
      toast.error("Please choose an audio file.");
      return;
    }
    if (nextFile.size > 50 * 1024 * 1024) {
      toast.error("Audio files must be 50 MB or smaller.");
      return;
    }
    const nextDuration = await getAudioDuration(nextFile);
    if (audioSource.startsWith("blob:")) URL.revokeObjectURL(audioSource);
    setFile(nextFile);
    setAudioSource(URL.createObjectURL(nextFile));
    setDuration(nextDuration);
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    void handleFile(event.target.files?.[0] ?? null);
    event.target.value = "";
  };

  const save = async (status: "draft" | "published") => {
    if (!title.trim()) {
      toast.error("Audio title is required.");
      return;
    }
    if (!record && !file) {
      toast.error("Please upload an audio file.");
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        title: title.trim(),
        groupName: groupName.trim(),
        lessonLabel: record?.lessonLabel,
        bengaliTitle: record?.bengaliTitle,
        description: description.trim(),
        transcript: transcript.trim(),
        translation: translation.trim(),
        status,
        isPublic: status === "published" ? isPublic : false,
        audio: file,
      };
      if (record) await updateAudioLesson(record.slug, payload);
      else await createAudioLesson(payload);
      toast.success(status === "published" ? "Audio published." : "Draft saved.");
      router.push("/admin/audio-management");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The audio could not be saved.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!isReady) return <div className="py-20 text-center">Loading audio...</div>;
  if (slug && (loadFailed || !record)) return <div className="py-20 text-center text-lg font-bold">Audio not found.</div>;

  return (
    <div className="mx-auto max-w-[1400px]">
      <header className="mb-6">
        <button aria-label="Back to audio list" className="grid size-10 place-items-center rounded-full text-[#087C22] hover:bg-[#EAF5E8]" onClick={() => router.push("/admin/audio-management")} type="button"><ArrowLeft size={26} /></button>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.035em] text-[#073516]">Add / Edit Audio</h1>
        <p className="text-[#59635C]">Upload audio and generate QR</p>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[1.6fr_0.8fr]">
        <section className="rounded-2xl border border-[#CDE0CE] bg-white p-5 shadow-[0_12px_35px_rgba(20,78,29,0.04)] sm:p-7">
          <label className="block font-extrabold text-[#123C1D]">Audio Title <span className="text-red-500">*</span>
            <input className="mt-2 h-12 w-full rounded-xl border border-[#BFC9C0] px-4 font-normal text-black outline-none focus:border-[#078A1A] focus:ring-2 focus:ring-[#078A1A]/10" onChange={(event) => setTitle(event.target.value)} placeholder="Enter audio title" value={title} />
          </label>

          <label className="mt-5 block font-extrabold text-[#123C1D]">
            Group Name
            <select
              className="mt-2 h-12 w-full rounded-xl border border-[#BFC9C0] px-4 font-normal text-black outline-none focus:border-[#078A1A] focus:ring-2 focus:ring-[#078A1A]/10"
              onChange={(event) => setGroupName(event.target.value)}
              value={groupName}
            >
              <option value="">No Group</option>
              {groupName && !groupNames.includes(groupName) && (
                <option hidden value={groupName}>Keep existing group</option>
              )}
              {groupNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            {groupName && !groupNames.includes(groupName) && (
              <span className="mt-1 block text-sm font-normal text-[#4E5751]">
                Current assignment: {groupName}
              </span>
            )}
          </label>

          <label className="mt-5 block font-extrabold text-[#123C1D]">Short Description
            <textarea className="mt-2 min-h-24 w-full resize-y rounded-xl border border-[#BFC9C0] px-4 py-3 font-normal text-black outline-none focus:border-[#078A1A] focus:ring-2 focus:ring-[#078A1A]/10" onChange={(event) => setDescription(event.target.value)} placeholder="Enter a short description (optional)" value={description} />
          </label>

          {!record && !file && (
            <div className="mt-5">
              <p className="font-extrabold text-[#123C1D]">Audio File Upload <span className="text-red-500">*</span></p>
              <label
                className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-[#BCD8BE] bg-[#F1F8EF] px-5 py-6 text-center transition hover:bg-[#EAF5E8]"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => { event.preventDefault(); void handleFile(event.dataTransfer.files[0] ?? null); }}
              >
                <input accept="audio/mpeg,audio/mp4,audio/wav,audio/x-m4a,.mp3,.m4a,.wav" className="sr-only" onChange={handleFileInput} type="file" />
                <UploadCloud className="text-[#07931B]" size={42} />
                <span className="mt-2 text-lg font-extrabold">Upload audio file</span>
                <span className="text-sm text-[#5F6861]">MP3, M4A, WAV (Max 50 MB)</span>
              </label>
            </div>
          )}

          {(record || file) && (
            <div className="mt-4 rounded-xl bg-[#F0F8EF] p-4">
              <h2 className="font-extrabold text-[#153D1E]">Current Audio</h2>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button aria-label={isPlaying ? "Pause current audio" : "Play current audio"} className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#E0F3DE] text-[#078A1A]" onClick={() => {
                  if (!audioRef.current) return;
                  if (audioRef.current.paused) void audioRef.current.play(); else audioRef.current.pause();
                }} type="button">{isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</button>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-extrabold">{file?.name ?? record?.fileName}</p>
                  <p className="text-sm text-[#58625B]">Duration: {formatDuration(duration)} • Size: {formatBytes(file?.size ?? record?.fileSizeBytes ?? 0)}</p>
                </div>
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#168E12] to-[#087B0C] px-5 py-3 font-extrabold text-white">
                  <RefreshCw size={20} /> Replace Audio
                  <input accept="audio/mpeg,audio/mp4,audio/wav,audio/x-m4a,.mp3,.m4a,.wav" className="sr-only" onChange={handleFileInput} type="file" />
                </label>
              </div>
              <audio onEnded={() => setIsPlaying(false)} onPause={() => setIsPlaying(false)} onPlay={() => setIsPlaying(true)} ref={audioRef} src={audioSource} />
              <p className="mt-3 flex items-start gap-2 border-t border-[#D5E7D5] pt-3 text-sm italic text-[#4D5850]"><Info className="mt-0.5 shrink-0 text-[#078A1A]" size={18} /> Replacing the audio keeps the existing QR code and lesson link unchanged.</p>
            </div>
          )}

          <label className="mt-5 block font-extrabold text-[#123C1D]">Transcript
            <textarea className="mt-2 min-h-24 w-full resize-y rounded-xl border border-[#BFC9C0] px-4 py-3 font-normal text-black outline-none focus:border-[#078A1A]" onChange={(event) => setTranscript(event.target.value)} placeholder="Enter transcript (optional)" value={transcript} />
          </label>

          <label className="mt-5 block font-extrabold text-[#123C1D]">Translation
            <textarea className="mt-2 min-h-24 w-full resize-y rounded-xl border border-[#BFC9C0] px-4 py-3 font-normal text-black outline-none focus:border-[#078A1A]" onChange={(event) => setTranslation(event.target.value)} placeholder="Enter translation (optional)" value={translation} />
          </label>

          <div className="mt-7 flex items-center justify-between gap-4 border-b border-[#D8E3D9] pb-5">
            <div><h2 className="font-extrabold text-[#123C1D]">Publication Status</h2><p className="text-sm text-[#59635C]">Make this audio publicly available</p></div>
            <button aria-label="Toggle public availability" aria-pressed={isPublic} className={`relative h-8 w-14 shrink-0 rounded-full transition ${isPublic ? "bg-[#128A0D]" : "bg-[#CDD2CE]"}`} onClick={() => setIsPublic((current) => !current)} type="button"><span className={`absolute top-1 size-6 rounded-full bg-white shadow transition ${isPublic ? "left-7" : "left-1"}`} /></button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#078119] font-extrabold text-[#087C22] transition hover:bg-[#EEF8EC] disabled:opacity-50" disabled={isSaving} onClick={() => void save("draft")} type="button"><FileText size={22} /> Save Draft</button>
            <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#168E12] to-[#087B0C] font-extrabold text-white transition hover:brightness-105 disabled:opacity-50" disabled={isSaving} onClick={() => void save("published")} type="button"><Send size={22} /> Publish</button>
          </div>
        </section>

        <aside className="rounded-2xl border border-[#CDE0CE] bg-white p-5 shadow-[0_12px_35px_rgba(20,78,29,0.04)] sm:p-7 xl:sticky xl:top-24">
          <h2 className="inline-flex rounded-full bg-[#E1F2DE] px-4 py-2 text-xl font-black text-[#113D1C]">QR Code</h2>
          <div className="mt-5 flex justify-center rounded-2xl bg-[#FAFCF9] p-4">
            <AudioQrCode className="aspect-square w-full max-w-[280px] rounded-xl" size={300} value={publicUrl} />
          </div>
          <p className="mt-3 break-all text-center text-xs text-[#68716D]">{publicUrl}</p>
          <button className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#168E12] to-[#087B0C] font-extrabold text-white" onClick={() => toast.success("QR code generated for this public audio link.")} type="button"><QrCode size={22} /> Generate QR</button>
          <button className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#078119] font-extrabold text-[#087C22]" onClick={() => void downloadQrCode(publicUrl, `${generatedSlug}-qr.png`)} type="button"><Download size={22} /> Download QR</button>
        </aside>
      </div>
    </div>
  );
}
