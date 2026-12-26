"use client";

import { ReactNode } from "react";
import toast from "react-hot-toast";
import { Save } from "lucide-react";

import PageHeader from "@/components/UI/headers/page-header";
import { CILS_SKILL_META, getSkillBankRoute } from "@/constant/cils-exam.constant";
import type { CilsSkill } from "@/types/cils-exam/question-bank.type";

import PartTabs, { EditorPart } from "./part-tabs";

interface EditorShellProps {
  skill: CilsSkill;
  title: string;
  description: string;
  breadcrumb: string;
  publishLabel?: string;
  parts: EditorPart[];
  activePart: string;
  onPartChange: (id: string) => void;
  children: ReactNode;
}

const EditorShell = ({
  skill,
  title,
  description,
  breadcrumb,
  publishLabel = "Save & Publish Test",
  parts,
  activePart,
  onPartChange,
  children,
}: EditorShellProps) => {
  return (
    <div className="space-y-6">
      <p className="text-xs text-[#657069]">
        CILS Question Bank <span className="mx-1">›</span>
        {CILS_SKILL_META[skill].label} Bank <span className="mx-1">›</span>
        <span className="font-semibold text-[#2E5A12]">{breadcrumb}</span>
      </p>
      <PageHeader
        backHref={getSkillBankRoute(skill)}
        title={title}
        description={description}
        actions={
          <button
            type="button"
            onClick={() => toast.success("Test saved and published")}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2E5A12] px-5 text-sm font-semibold text-white hover:bg-[#244A0D]"
          >
            <Save className="h-4 w-4" />
            {publishLabel}
          </button>
        }
      />
      <PartTabs parts={parts} activeId={activePart} onChange={onPartChange} />
      {children}
    </div>
  );
};

export default EditorShell;
