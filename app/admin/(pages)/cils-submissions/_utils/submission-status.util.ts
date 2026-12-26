import type { BadgeTone } from "@/components/UI/badges/tone-badge";
import type { AvatarTone } from "@/components/UI/avatars/initials-avatar";
import type { GradingState, SubmissionStatus } from "@/types/cils-exam/submission.type";

export const submissionStatusMeta: Record<
  SubmissionStatus,
  { label: string; tone: BadgeTone; avatar: AvatarTone }
> = {
  passed: { label: "Passed", tone: "lime", avatar: "lime" },
  failed: { label: "Failed", tone: "red", avatar: "red" },
  pending: { label: "Pending Review", tone: "orange", avatar: "orange" },
};

export const gradingStateMeta: Record<GradingState, { label: string; tone: BadgeTone }> = {
  auto: { label: "AI Auto-Graded", tone: "lime" },
  queued: { label: "AI Queued", tone: "gray" },
  override: { label: "AI + Admin Override", tone: "dark" },
};
