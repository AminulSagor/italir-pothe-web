import SkillHubView from "../../_components/hub/skill-hub-view";

interface SkillHubPageProps {
  params: Promise<{ milestoneId: string }>;
}

const SkillHubPage = async ({ params }: SkillHubPageProps) => {
  const { milestoneId } = await params;

  return <SkillHubView key={milestoneId} milestoneId={milestoneId} />;
};

export default SkillHubPage;
