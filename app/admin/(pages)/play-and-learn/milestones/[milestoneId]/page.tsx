import { notFound } from "next/navigation";

import SkillHubView from "../../_components/hub/skill-hub-view";
import { findMilestone } from "../../_utils/milestone-lookup.util";

interface SkillHubPageProps {
  params: Promise<{ milestoneId: string }>;
}

const SkillHubPage = async ({ params }: SkillHubPageProps) => {
  const { milestoneId } = await params;
  const lookup = findMilestone(milestoneId);

  if (!lookup?.milestone.configured) notFound();

  return <SkillHubView milestoneId={milestoneId} />;
};

export default SkillHubPage;
