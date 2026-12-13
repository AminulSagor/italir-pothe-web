import { serviceClient } from "@/service/base/service_client";
import type {
  AudioListResponse,
  AudioPublicationStatus,
  ManagedAudio,
  PublicAudioLesson,
} from "@/types/audio-management/audio-management.type";

const ADMIN_ENDPOINT = "/admin/audio-lessons";
const GROUP_OPTIONS_ENDPOINT = `${ADMIN_ENDPOINT}/groups/options`;

export const listAudioGroupNames = () =>
  serviceClient.get<string[]>(GROUP_OPTIONS_ENDPOINT);

export const createAudioGroup = (name: string) =>
  serviceClient.post<{ name: string }>(GROUP_OPTIONS_ENDPOINT, { name });

export const deleteAudioGroup = (name: string) =>
  serviceClient.deleteWithBody<{ deleted: boolean }>(GROUP_OPTIONS_ENDPOINT, { name });

export interface AudioListParameters {
  search?: string;
  groupName?: string;
  status?: "all" | AudioPublicationStatus;
  visibility?: "all" | "public" | "private";
  page?: number;
  limit?: number;
}

export interface SaveAudioPayload {
  title: string;
  groupName?: string;
  lessonLabel?: string | null;
  bengaliTitle?: string | null;
  description?: string | null;
  transcript?: string | null;
  translation?: string | null;
  status: AudioPublicationStatus;
  isPublic: boolean;
  audio?: File | null;
}

const toFormData = (payload: SaveAudioPayload) => {
  const formData = new FormData();
  formData.append("title", payload.title);
  formData.append("status", payload.status);
  formData.append("isPublic", String(payload.isPublic));

  const optionalFields = [
    "groupName",
    "lessonLabel",
    "bengaliTitle",
    "description",
    "transcript",
    "translation",
  ] as const;
  optionalFields.forEach((field) => {
    const value = payload[field];
    if (value !== undefined && value !== null) formData.append(field, value);
  });

  if (payload.audio) formData.append("audio", payload.audio);
  return formData;
};

export const listAudioLessons = (parameters: AudioListParameters) => {
  const query = new URLSearchParams();
  if (parameters.search?.trim()) query.set("search", parameters.search.trim());
  if (parameters.groupName) query.set("groupName", parameters.groupName);
  if (parameters.status && parameters.status !== "all") query.set("status", parameters.status);
  if (parameters.visibility && parameters.visibility !== "all") query.set("visibility", parameters.visibility);
  query.set("page", String(parameters.page ?? 1));
  query.set("limit", String(parameters.limit ?? 10));
  return serviceClient.get<AudioListResponse>(`${ADMIN_ENDPOINT}?${query}`);
};

export const getAdminAudioLesson = (slug: string) =>
  serviceClient.get<ManagedAudio>(`${ADMIN_ENDPOINT}/${encodeURIComponent(slug)}`);

export const getAdminAudioPreviewUrl = (slug: string) =>
  serviceClient.get<{ url: string; expiresInSeconds: number }>(
    `${ADMIN_ENDPOINT}/${encodeURIComponent(slug)}/preview-url`,
  );

export const createAudioLesson = (payload: SaveAudioPayload) =>
  serviceClient.postForm<ManagedAudio>(ADMIN_ENDPOINT, toFormData(payload));

export const updateAudioLesson = (slug: string, payload: SaveAudioPayload) =>
  serviceClient.patchForm<ManagedAudio>(
    `${ADMIN_ENDPOINT}/${encodeURIComponent(slug)}`,
    toFormData(payload),
  );

export const updateAudioLessonStatus = (
  slug: string,
  status: AudioPublicationStatus,
  isPublic?: boolean,
) =>
  serviceClient.patch<ManagedAudio>(
    `${ADMIN_ENDPOINT}/${encodeURIComponent(slug)}/status`,
    { status, ...(isPublic === undefined ? {} : { isPublic }) },
  );

export const bulkUpdateAudioLessonStatus = (
  slugs: string[],
  status: AudioPublicationStatus,
) => serviceClient.patch<{ updated: number }>(`${ADMIN_ENDPOINT}/bulk/status`, { slugs, status });

export const deleteAudioLesson = (slug: string) =>
  serviceClient.delete<{ deleted: boolean }>(`${ADMIN_ENDPOINT}/${encodeURIComponent(slug)}`);

export const deleteAudioLessons = (slugs: string[]) =>
  serviceClient.deleteWithBody<{ deleted: number }>(`${ADMIN_ENDPOINT}/bulk`, {
    slugs,
  });

export const getPublicAudioLesson = (slug: string) =>
  serviceClient.get<PublicAudioLesson>(`/audio-lessons/${encodeURIComponent(slug)}`);
