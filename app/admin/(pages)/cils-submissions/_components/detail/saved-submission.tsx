"use client";

import { useCallback, useState } from "react";

import LoadState from "@/app/admin/(pages)/play-and-learn/_components/shared/load-state";
import { useRemoteData } from "@/app/admin/(pages)/play-and-learn/_hooks/use-remote-data";
import { getSubmission } from "@/service/cils-exam/submission.service";
import type { SubmissionDetails } from "@/types/cils-exam/submission.type";

import SubmissionDetailView from "./submission-detail-view";

const SavedSubmission = ({ id }: { id: string }) => {
  const fetchSubmission = useCallback(() => getSubmission(id), [id]);
  const { data, error, reload } = useRemoteData(fetchSubmission);
  const [saved, setSaved] = useState<SubmissionDetails | null>(null);

  if (!data) return <LoadState error={error} onRetry={reload} />;

  return <SubmissionDetailView submission={saved ?? data} onSaved={setSaved} />;
};

export default SavedSubmission;
