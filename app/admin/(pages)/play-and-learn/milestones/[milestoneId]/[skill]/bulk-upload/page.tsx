import { notFound } from "next/navigation";

import BulkUploadView from "../../../../_components/bulk/bulk-upload-view";
import { resolveSkillRoute } from "../../../../_utils/route-params.util";

interface BulkUploadPageProps {
  params: Promise<{ milestoneId: string; skill: string }>;
}

const BulkUploadPage = async ({ params }: BulkUploadPageProps) => {
  const { milestoneId, skill } = await params;
  const resolved = resolveSkillRoute(milestoneId, skill);

  if (!resolved) notFound();

  return <BulkUploadView key={resolved} milestoneId={milestoneId} skill={resolved} />;
};

export default BulkUploadPage;
