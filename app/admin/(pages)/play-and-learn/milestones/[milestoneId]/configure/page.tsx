import MilestoneConfigView from "../../../_components/milestone/milestone-config-view";

interface ConfigureMilestonePageProps {
  params: Promise<{ milestoneId: string }>;
}

const ConfigureMilestonePage = async ({ params }: ConfigureMilestonePageProps) => {
  const { milestoneId } = await params;

  return <MilestoneConfigView key={milestoneId} milestoneId={milestoneId} />;
};

export default ConfigureMilestonePage;
