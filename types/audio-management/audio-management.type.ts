export type AudioPublicationStatus = "published" | "draft";

export interface ManagedAudio {
  id: string;
  slug: string;
  lessonLabel: string;
  title: string;
  bengaliTitle: string;
  description: string;
  transcript: string;
  translation: string;
  status: AudioPublicationStatus;
  isPublic: boolean;
  durationSeconds: number;
  fileName: string;
  fileSizeBytes: number;
  audioUrl: string;
  hasCustomAudio: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ManagedAudioDraft = Omit<ManagedAudio, "id" | "createdAt" | "updatedAt">;
