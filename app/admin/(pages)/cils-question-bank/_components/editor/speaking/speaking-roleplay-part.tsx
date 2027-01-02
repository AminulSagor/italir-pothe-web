"use client";

import { UsersRound } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { RoleplayContent } from "@/types/cils-exam/question-set.type";

import { changeItem, useSetForm } from "../../../_hooks/use-set-form";
import { toLetter } from "../../../_utils/set-problem.util";
import SectionCard from "../shared/section-card";
import SubCard from "../shared/sub-card";

const SpeakingRoleplayPart = () => {
  const { content, update } = useSetForm<RoleplayContent>();

  const changeRole = (index: number, patch: Partial<RoleplayContent["roles"][number]>) =>
    update((current) => ({ ...current, roles: changeItem(current.roles, index, patch) }));

  return (
    <SectionCard
      icon={UsersRound}
      title="Part 1: Roleplay Scenario Prompts"
      badge="CILS A2 · Prova 1"
      subtitle="Define the roleplay scenario prompts for two roles."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {content.roles.map((role, index) => {
          const name = `Role ${toLetter(index)}`;

          return (
            <SubCard
              key={name}
              icon={UsersRound}
              title={`${name} · Roleplay Scenario Prompt`}
              badge={<ToneBadge tone="lime">{name}</ToneBadge>}
            >
              <LabeledField
                label="Scenario Title (Italian)"
                value={role.scenarioTitle}
                onChange={(event) => changeRole(index, { scenarioTitle: event.target.value })}
              />
              <LabeledField
                label={`${name} Title`}
                value={role.roleTitle}
                onChange={(event) => changeRole(index, { roleTitle: event.target.value })}
              />
              <LabeledTextarea
                label={`${name} Scenario Prompt (Italian)`}
                rows={4}
                value={role.prompt}
                onChange={(event) => changeRole(index, { prompt: event.target.value })}
              />
            </SubCard>
          );
        })}
      </div>
    </SectionCard>
  );
};

export default SpeakingRoleplayPart;
