import { notFound } from "next/navigation";

import { bulkImportConfigMock } from "@/mock/cils-exam/bulk-import.mock";
import { skillBankConfigMock } from "@/mock/cils-exam/question-bank.mock";

import SkillBankView from "../_components/bank/skill-bank-view";
import { isCilsSkill } from "../_utils/skill-param.util";

interface SkillBankPageProps {
  params: Promise<{
    skill: string;
  }>;
}

export default async function SkillBankPage({ params }: SkillBankPageProps) {
  const { skill } = await params;

  if (!isCilsSkill(skill)) notFound();

  return (
    <SkillBankView
      key={skill}
      config={skillBankConfigMock[skill]}
      bulkConfig={bulkImportConfigMock[skill]}
    />
  );
}
