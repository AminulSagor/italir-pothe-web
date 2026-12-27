import { notFound } from "next/navigation";

import RegionFormView from "../../_components/region/region-form-view";
import { findRegion } from "../../_utils/milestone-lookup.util";

interface RegionConfigPageProps {
  params: Promise<{ regionId: string }>;
}

const RegionConfigPage = async ({ params }: RegionConfigPageProps) => {
  const { regionId } = await params;
  const region = findRegion(regionId);

  if (!region) notFound();

  return <RegionFormView key={region.id} mode="edit" regionId={region.id} />;
};

export default RegionConfigPage;
