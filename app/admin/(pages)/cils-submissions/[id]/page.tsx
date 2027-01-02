import SavedSubmission from "../_components/detail/saved-submission";

interface SubmissionDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SubmissionDetailPage({ params }: SubmissionDetailPageProps) {
  const { id } = await params;

  return <SavedSubmission id={id} />;
}
