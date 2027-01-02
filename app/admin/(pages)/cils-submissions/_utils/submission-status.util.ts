import type { BadgeTone } from "@/components/UI/badges/tone-badge";
import type { AvatarTone } from "@/components/UI/avatars/initials-avatar";
import type { SubmissionRow, SubmissionStatus } from "@/types/cils-exam/submission.type";

export type GradingState = "auto" | "queued" | "override";

export const getGradingState = (status: SubmissionStatus, hasAdminMarks: boolean): GradingState => {
  if (status === "pending") return "queued";
  return hasAdminMarks ? "override" : "auto";
};

export const getStudentName = ({ student }: Pick<SubmissionRow, "student">): string =>
  student.name ?? "Unknown student";

const dateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
const timeFormatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

/** "Dec 25, 2026 · 09:42" */
export const formatSubmissionDate = (value: string): string => {
  const date = new Date(value);

  return `${dateFormatter.format(date)} · ${timeFormatter.format(date)}`;
};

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
