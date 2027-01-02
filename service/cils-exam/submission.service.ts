import { serviceClient } from "@/service/base/service_client";
import type {
  SaveMarksPayload,
  SubmissionDetails,
  SubmissionListParams,
  SubmissionPage,
} from "@/types/cils-exam/submission.type";

const BASE = "/admin/cils/submissions";
const SETTINGS = "/admin/cils/settings";

interface CilsSettings {
  resultDelayMinutes: number;
}

export const getSubmissions = ({ status, search, page, limit }: SubmissionListParams) => {
  const query = new URLSearchParams({ page: String(page), limit: String(limit) });

  if (status) query.set("status", status);
  if (search) query.set("search", search);

  return serviceClient.get<SubmissionPage>(`${BASE}?${query.toString()}`);
};

export const getSubmission = (id: string) => serviceClient.get<SubmissionDetails>(`${BASE}/${id}`);

/** Keeps the marks without showing them to the student. */
export const saveSubmissionMarks = (id: string, payload: SaveMarksPayload) =>
  serviceClient.put<SubmissionDetails>(`${BASE}/${id}/marks`, payload);

/** The student sees the marks and gets a notification. */
export const publishSubmission = (id: string, payload: SaveMarksPayload) =>
  serviceClient.post<SubmissionDetails>(`${BASE}/${id}/publish`, payload);

/** Gives the number of exams that are marked again. */
export const recheckGradingQueue = async () =>
  (await serviceClient.post<{ exams: number }>(`${BASE}/recheck`)).exams;

export const getResultDelay = async () =>
  (await serviceClient.get<CilsSettings>(SETTINGS)).resultDelayMinutes;

export const updateResultDelay = async (resultDelayMinutes: number) =>
  (await serviceClient.put<CilsSettings>(SETTINGS, { resultDelayMinutes })).resultDelayMinutes;
