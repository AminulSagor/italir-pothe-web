import { notFound } from "next/navigation";

import MilestoneFormView from "../../../_components/milestone/milestone-form-view";
import { findMilestone } from "../../../_utils/milestone-lookup.util";

interface ConfigureMilestonePageProps {
  params: Promise<{ milestoneId: string }>;
}

const ConfigureMilestonePage = async ({ params }: ConfigureMilestonePageProps) => {
  const { milestoneId } = await params;
  const lookup = findMilestone(milestoneId);

  if (!lookup) notFound();

  return <MilestoneFormView key={milestoneId} mode="edit" regionId={lookup.region.id} milestoneId={milestoneId} />;
};

export default ConfigureMilestonePage;
