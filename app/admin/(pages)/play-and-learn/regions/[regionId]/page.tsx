import RegionConfigView from "../../_components/region/region-config-view";

interface RegionConfigPageProps {
  params: Promise<{ regionId: string }>;
}

const RegionConfigPage = async ({ params }: RegionConfigPageProps) => {
  const { regionId } = await params;

  return <RegionConfigView key={regionId} regionId={regionId} />;
};

export default RegionConfigPage;
