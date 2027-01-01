import { notFound } from "next/navigation";

import { isPlayLearnSkill } from "@/constant/play-and-learn.constant";

import BulkUploadView from "../../../../_components/bulk/bulk-upload-view";

interface BulkUploadPageProps {
  params: Promise<{ milestoneId: string; skill: string }>;
}

const BulkUploadPage = async ({ params }: BulkUploadPageProps) => {
  const { milestoneId, skill } = await params;

  if (!isPlayLearnSkill(skill)) notFound();

  return <BulkUploadView key={skill} milestoneId={milestoneId} skill={skill} />;
};

export default BulkUploadPage;
