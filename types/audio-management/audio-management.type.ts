export type AudioPublicationStatus = "published" | "draft";

export interface ManagedAudio {
  id: string;
  slug: string;
  lessonLabel: string;
  title: string;
  groupName?: string | null;
  bengaliTitle: string | null;
  description: string | null;
  transcript: string | null;
  translation: string | null;
  status: AudioPublicationStatus;
  isPublic: boolean;
  durationSeconds: number;
  fileName: string;
  fileSizeBytes: number;
  audioUrl: string | null;
  publicPageUrl?: string;
  publishedAt?: string | null;
  /** Legacy dummy-data flag retained only for type compatibility. */
  hasCustomAudio?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AudioListResponse {
  items: ManagedAudio[];
  groupNames: string[];
  pagination: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
  summary: {
    total: number;
    published: number;
    draft: number;
    public: number;
  };
}

export interface PublicAudioLesson {
  id: string;
  slug: string;
  lessonLabel: string;
  title: string;
  bengaliTitle: string | null;
  description: string | null;
  transcript: string | null;
  translation: string | null;
  durationSeconds: number;
  audioUrl: string;
  publishedAt: string | null;
}
