import MilestoneConfigView from "../../../../_components/milestone/milestone-config-view";

interface NewMilestonePageProps {
  params: Promise<{ regionId: string }>;
}

const NewMilestonePage = async ({ params }: NewMilestonePageProps) => {
  const { regionId } = await params;

  return <MilestoneConfigView key={regionId} regionId={regionId} />;
};

export default NewMilestonePage;
