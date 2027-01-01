import type { MilestoneFormValues } from "@/schema/play-and-learn/milestone.schema";
import type { RegionFormValues } from "@/schema/play-and-learn/region.schema";
import { serviceClient } from "@/service/base/service_client";
import {
  confirmUpload,
  createSignedUploadUrl,
  uploadToSignedUrl,
  type UploadProgressCallback,
} from "@/service/files/file_upload";
import type { BulkRowCheck } from "@/types/play-and-learn/bulk-upload.type";
import type { PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";
import type {
  MilestoneHub,
  PlayLearnSkill,
  QuestionDetails,
  QuestionFile,
  QuestionListParams,
  QuestionPage,
  SaveQuestionPayload,
  SkillQuestionPage,
  SkillTrail,
} from "@/types/play-and-learn/question-bank.type";
import type { StudentListParams, StudentProgressPage } from "@/types/play-and-learn/student-progress.type";

const BASE = "/admin/play-learn";

const skillPath = (milestoneId: string, skill: PlayLearnSkill) =>
  `${BASE}/milestones/${milestoneId}/skills/${skill}`;

const toQuery = (params: QuestionListParams | StudentListParams): string => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.set(key, String(value));
  });

  return query.toString();
};

export const getPlayLearnMap = async () =>
  (await serviceClient.get<{ regions: PlayLearnRegion[] }>(`${BASE}/map`)).regions;

export const createRegion = (values: RegionFormValues) =>
  serviceClient.post<{ id: string }>(`${BASE}/regions`, values);

export const updateRegion = (regionId: string, values: RegionFormValues) =>
  serviceClient.put<{ id: string }>(`${BASE}/regions/${regionId}`, values);

export const createMilestone = (regionId: string, values: MilestoneFormValues) =>
  serviceClient.post<{ id: string }>(`${BASE}/regions/${regionId}/milestones`, values);

export const updateMilestone = (milestoneId: string, values: MilestoneFormValues) =>
  serviceClient.put<{ id: string }>(`${BASE}/milestones/${milestoneId}`, values);

export const getMilestoneHub = (milestoneId: string) =>
  serviceClient.get<MilestoneHub>(`${BASE}/milestones/${milestoneId}`);

export const getMilestoneQuestions = (milestoneId: string, params: QuestionListParams) =>
  serviceClient.get<QuestionPage>(`${BASE}/milestones/${milestoneId}/questions?${toQuery(params)}`);

export const getSkillQuestions = (
  milestoneId: string,
  skill: PlayLearnSkill,
  params: Omit<QuestionListParams, "skill">,
) => serviceClient.get<SkillQuestionPage>(`${skillPath(milestoneId, skill)}/questions?${toQuery(params)}`);

export const setPassMark = (milestoneId: string, skill: PlayLearnSkill, passMark: number) =>
  serviceClient.put<SkillTrail>(`${skillPath(milestoneId, skill)}/pass-mark`, { passMark });

export const publishSkill = (milestoneId: string, skill: PlayLearnSkill) =>
  serviceClient.post<SkillTrail>(`${skillPath(milestoneId, skill)}/publish`);

export const getQuestion = (questionId: string) =>
  serviceClient.get<QuestionDetails>(`${BASE}/questions/${questionId}`);

export const createQuestion = (
  milestoneId: string,
  skill: PlayLearnSkill,
  payload: SaveQuestionPayload & { type: string },
) => serviceClient.post<QuestionDetails>(`${skillPath(milestoneId, skill)}/questions`, payload);

type NewQuestion = SaveQuestionPayload & { type: string };

export const checkQuestions = async (skill: PlayLearnSkill, questions: Omit<NewQuestion, "status">[]) =>
  (await serviceClient.post<{ rows: BulkRowCheck[] }>(`${BASE}/skills/${skill}/questions/check`, { questions })).rows;

export const createQuestions = (milestoneId: string, skill: PlayLearnSkill, questions: NewQuestion[]) =>
  serviceClient.post<{ created: number; trail: SkillTrail }>(`${skillPath(milestoneId, skill)}/questions/bulk`, {
    questions,
  });

export const getStudentProgress = (params: StudentListParams) =>
  serviceClient.get<StudentProgressPage>(`${BASE}/students?${toQuery(params)}`);

export const updateQuestion = (questionId: string, payload: SaveQuestionPayload) =>
  serviceClient.put<QuestionDetails>(`${BASE}/questions/${questionId}`, payload);

export const deleteQuestion = (questionId: string) =>
  serviceClient.delete<{ id: string; trail: SkillTrail }>(`${BASE}/questions/${questionId}`);

type QuestionMedia = "audio" | "image";

/** Browsers name the same audio file in different ways, so the ending decides. */
const MIME_TYPES: Record<QuestionMedia, Record<string, string>> = {
  audio: { mp3: "audio/mpeg", wav: "audio/wav", m4a: "audio/mp4" },
  image: { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp" },
};

const MAX_MEGABYTES: Record<QuestionMedia, number> = { audio: 15, image: 5 };

const readAudioSeconds = (url: string): Promise<number | undefined> =>
  new Promise((resolve) => {
    const audio = new Audio();

    audio.preload = "metadata";
    audio.onloadedmetadata = () =>
      resolve(Number.isFinite(audio.duration) ? Math.round(audio.duration) : undefined);
    audio.onerror = () => resolve(undefined);
    audio.src = url;
  });

export const uploadQuestionFile = async (
  file: File,
  media: QuestionMedia,
  onProgress: UploadProgressCallback,
): Promise<QuestionFile> => {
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
      filePurpose: media === "audio" ? ("play_learn_audio" as const) : ("play_learn_image" as const),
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
