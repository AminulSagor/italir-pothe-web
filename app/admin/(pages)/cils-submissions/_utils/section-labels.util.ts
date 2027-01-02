import type { CilsSkill } from "@/types/cils-exam/question-bank.type";
import type { CilsPart } from "@/types/cils-exam/question-set.type";

export const SECTION_LABELS: Record<CilsSkill, string> = {
  listening: "Listening · Ascolto",
  reading: "Reading · Lettura",
  writing: "Writing · Scrittura",
  speaking: "Oral · Produzione Orale",
};

export const PROVA_TITLES: Record<CilsSkill, Record<CilsPart, string>> = {
  listening: { 1: "Dialoghi", 2: "Annunci" },
  reading: { 1: "Completare", 2: "Abbinamento" },
  writing: { 1: "Immagine", 2: "Messaggi" },
  speaking: { 1: "Dialogo", 2: "Monologo" },
};
