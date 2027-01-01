import { notFound } from "next/navigation";

import { isPlayLearnSkill } from "@/constant/play-and-learn.constant";

import SkillBankView from "../../../_components/bank/skill-bank-view";

interface SkillBankPageProps {
  params: Promise<{ milestoneId: string; skill: string }>;
}

const SkillBankPage = async ({ params }: SkillBankPageProps) => {
  const { milestoneId, skill } = await params;

  if (!isPlayLearnSkill(skill)) notFound();

  return <SkillBankView key={skill} milestoneId={milestoneId} skill={skill} />;
};

export default SkillBankPage;
