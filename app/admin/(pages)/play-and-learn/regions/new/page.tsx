import { DRAFT_REGION } from "@/mock/play-and-learn/milestone-map.mock";

import RegionFormView from "../../_components/region/region-form-view";

const NewRegionPage = () => {
  return <RegionFormView mode="create" regionId={DRAFT_REGION.id} />;
};

export default NewRegionPage;
