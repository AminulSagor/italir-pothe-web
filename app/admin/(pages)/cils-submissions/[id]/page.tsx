import { notFound } from "next/navigation";

import {
  buildSubmissionDetailMock,
  submissionRowsMock,
} from "@/mock/cils-exam/submissions.mock";

import SubmissionDetailView from "../_components/detail/submission-detail-view";

interface SubmissionDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SubmissionDetailPage({ params }: SubmissionDetailPageProps) {
  const { id } = await params;
  const row = submissionRowsMock.find((item) => item.id === id);

  if (!row) notFound();

  return <SubmissionDetailView detail={buildSubmissionDetailMock(row)} />;
}
