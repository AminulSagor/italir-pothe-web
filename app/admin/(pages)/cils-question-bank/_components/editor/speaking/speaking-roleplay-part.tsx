"use client";

import { UsersRound } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { RoleplayRole } from "@/types/cils-exam/editor.type";

import SectionCard from "../shared/section-card";

interface SpeakingRoleplayPartProps {
  roles: RoleplayRole[];
  onRoleChange: (id: string, patch: Partial<RoleplayRole>) => void;
}

const levels = ["CILS A1", "CILS A2", "CILS B1", "CILS B2"];

const SpeakingRoleplayPart = ({ roles, onRoleChange }: SpeakingRoleplayPartProps) => {
  return (
    <SectionCard
      icon={UsersRound}
      title="Part 1: Roleplay Scenario Prompts"
      badge="CILS A2 · Prova 1"
      subtitle="Define the roleplay scenario prompts for two roles."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {roles.map((role) => (
          <div key={role.id} className="space-y-3 rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
                <UsersRound className="h-4 w-4 text-[#2E5A12]" />
                {role.label} · Roleplay Scenario Prompt
              </p>
              <ToneBadge tone="lime">{role.label}</ToneBadge>
            </div>
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_140px]">
              <LabeledField
                label="Scenario Title (Italian)"
                value={role.scenarioTitle}
                onChange={(event) => onRoleChange(role.id, { scenarioTitle: event.target.value })}
              />
              <label className="block space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
                  CEFR Level
                </span>
                <select
                  value={role.level}
                  onChange={(event) => onRoleChange(role.id, { level: event.target.value })}
                  className="h-11 w-full rounded-xl border border-[#DDE3DD] bg-white px-3 text-sm font-semibold outline-none"
                >
                  {levels.map((level) => (
                    <option key={level}>{level}</option>
                  ))}
                </select>
              </label>
            </div>
            <LabeledField
              label={`${role.label} Title`}
              value={role.roleTitle}
              onChange={(event) => onRoleChange(role.id, { roleTitle: event.target.value })}
            />
            <LabeledTextarea
              label={`${role.label} Scenario Prompt (Italian)`}
              rows={4}
              value={role.prompt}
              onChange={(event) => onRoleChange(role.id, { prompt: event.target.value })}
            />
          </div>
        ))}
      </div>
    </SectionCard>
  );
};

export default SpeakingRoleplayPart;
