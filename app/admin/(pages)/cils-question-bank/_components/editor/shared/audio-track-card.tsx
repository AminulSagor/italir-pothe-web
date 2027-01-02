"use client";

import { CloudUpload, FileAudio, LoaderCircle, Upload } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import { MEDIA_LIMITS } from "@/service/cils-exam/question-set.service";
import type { ListeningContent, SetFile } from "@/types/cils-exam/question-set.type";

import { useSetForm } from "../../../_hooks/use-set-form";
import AudioPlayer from "./audio-player";
import MediaUpload from "./media-upload";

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
