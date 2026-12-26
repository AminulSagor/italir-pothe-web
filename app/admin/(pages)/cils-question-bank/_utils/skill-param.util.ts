import { CILS_SKILLS } from "@/constant/cils-exam.constant";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";

export const isCilsSkill = (value: string): value is CilsSkill =>
  CILS_SKILLS.includes(value as CilsSkill);
