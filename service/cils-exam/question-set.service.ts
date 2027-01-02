import { serviceClient } from "@/service/base/service_client";
import {
  confirmUpload,
  createSignedUploadUrl,
  uploadToSignedUrl,
  type UploadProgressCallback,
} from "@/service/files/file_upload";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type {
  BulkImportResult,
  BulkSet,
  BulkSetCheck,
  CilsPart,
  QuestionSetDetails,
  QuestionSetListParams,
  QuestionSetPage,
  SaveQuestionSetPayload,
  SetFile,
  SkillStats,
} from "@/types/cils-exam/question-set.type";

const BASE = "/admin/cils/question-sets";

const toQuery = (params: QuestionSetListParams): string => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.set(key, String(value));
  });

  return query.toString();
};

export const getQuestionSets = (params: QuestionSetListParams) =>
  serviceClient.get<QuestionSetPage>(`${BASE}?${toQuery(params)}`);

export const getQuestionSetStats = async () =>
  (await serviceClient.get<{ skills: SkillStats[] }>(`${BASE}/stats`)).skills;

export const getQuestionSet = (id: string) => serviceClient.get<QuestionSetDetails>(`${BASE}/${id}`);

export const createQuestionSet = (payload: SaveQuestionSetPayload & { skill: CilsSkill; part: CilsPart }) =>
  serviceClient.post<QuestionSetDetails>(BASE, payload);

export const updateQuestionSet = (id: string, payload: SaveQuestionSetPayload) =>
  serviceClient.put<QuestionSetDetails>(`${BASE}/${id}`, payload);

export const deleteQuestionSet = (id: string) => serviceClient.delete<{ id: string }>(`${BASE}/${id}`);

/** Says what is wrong in each row. Saves nothing. */
export const checkQuestionSets = async (skill: CilsSkill, sets: BulkSet[]) =>
  (await serviceClient.post<{ rows: BulkSetCheck[] }>(`${BASE}/bulk/${skill}/check`, { sets })).rows;

export const importQuestionSets = (skill: CilsSkill, sets: BulkSet[]) =>
  serviceClient.post<BulkImportResult>(`${BASE}/bulk/${skill}`, { sets });

export type SetMedia = "audio" | "image";

/** Browsers name the same audio file in different ways, so the ending decides. */
const MIME_TYPES: Record<SetMedia, Record<string, string>> = {
  audio: { mp3: "audio/mpeg", wav: "audio/wav", m4a: "audio/mp4" },
  image: { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp" },
};

/** The same limits as the backend. */
const MAX_MEGABYTES: Record<SetMedia, number> = { audio: 20, image: 5 };

export const MEDIA_ACCEPT: Record<SetMedia, string> = {
  audio: ".mp3,.wav,.m4a",
  image: ".png,.jpg,.jpeg,.webp",
};

export const MEDIA_LIMITS: Record<SetMedia, string> = {
  audio: `MP3 · WAV · M4A · Max ${MAX_MEGABYTES.audio} MB`,
  image: `PNG · JPG · WEBP · Max ${MAX_MEGABYTES.image} MB`,
};

const readAudioSeconds = (url: string): Promise<number | undefined> =>
  new Promise((resolve) => {
    const audio = new Audio();

    audio.preload = "metadata";
    audio.onloadedmetadata = () =>
      resolve(Number.isFinite(audio.duration) ? Math.round(audio.duration) : undefined);
    audio.onerror = () => resolve(undefined);
    audio.src = url;
  });

export const uploadSetFile = async (
  file: File,
  media: SetMedia,
  onProgress: UploadProgressCallback,
): Promise<SetFile> => {
  const mimeType = MIME_TYPES[media][file.name.split(".").pop()?.toLowerCase() ?? ""];

  if (!mimeType) {
    throw new Error(media === "audio" ? "Use an MP3, WAV, or M4A file." : "Use a PNG, JPG, or WEBP file.");
  }
  if (file.size > MAX_MEGABYTES[media] * 1024 * 1024) {
    throw new Error(`The file can be at most ${MAX_MEGABYTES[media]} MB.`);
  }

  const url = URL.createObjectURL(file);

  try {
    const durationSeconds = media === "audio" ? await readAudioSeconds(url) : undefined;
    const details = {
      originalName: file.name,
      mimeType,
      sizeBytes: file.size,
      filePurpose: media === "audio" ? ("cils_audio" as const) : ("cils_image" as const),
      visibility: "private" as const,
    };
    const signed = await createSignedUploadUrl(details);

    await uploadToSignedUrl(signed.signedUploadUrl, file, mimeType, onProgress);

    const confirmed = await confirmUpload({
      ...details,
      storageKey: signed.storageKey,
      mediaType: media,
      title: file.name,
      durationSeconds,
    });

    return {
      fileId: confirmed.file.id,
      url,
      originalName: file.name,
      durationSeconds: durationSeconds ?? null,
    };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
};
