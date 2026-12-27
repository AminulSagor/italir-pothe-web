import { notFound } from "next/navigation";

import SkillBankView from "../../../_components/bank/skill-bank-view";
import { resolveSkillRoute } from "../../../_utils/route-params.util";

interface SkillBankPageProps {
  params: Promise<{ milestoneId: string; skill: string }>;
}

const SkillBankPage = async ({ params }: SkillBankPageProps) => {
  const { milestoneId, skill } = await params;
  const resolved = resolveSkillRoute(milestoneId, skill);

  if (!resolved) notFound();

  return <SkillBankView key={resolved} milestoneId={milestoneId} skill={resolved} />;
};

export default SkillBankPage;
