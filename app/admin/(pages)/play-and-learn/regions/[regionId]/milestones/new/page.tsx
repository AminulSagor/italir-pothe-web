import { notFound } from "next/navigation";

import MilestoneFormView from "../../../../_components/milestone/milestone-form-view";
import { findRegion } from "../../../../_utils/milestone-lookup.util";

interface NewMilestonePageProps {
  params: Promise<{ regionId: string }>;
}

const NewMilestonePage = async ({ params }: NewMilestonePageProps) => {
  const { regionId } = await params;
  const region = findRegion(regionId);

  if (!region) notFound();

  const firstOpenSlot = region.milestones.find((milestone) => !milestone.configured) ?? region.milestones[0];

  return <MilestoneFormView mode="create" regionId={region.id} milestoneId={firstOpenSlot.id} />;
};

export default NewMilestonePage;
