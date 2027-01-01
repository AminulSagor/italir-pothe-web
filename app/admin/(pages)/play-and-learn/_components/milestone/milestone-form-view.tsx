"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { ArrowRight, Save } from "lucide-react";

import { getRegionConfigRoute, getSkillHubRoute, PLAY_LEARN_ROUTE } from "@/constant/play-and-learn.constant";
import { milestoneFormSchema, type MilestoneFormValues } from "@/schema/play-and-learn/milestone.schema";
import { createMilestone, updateMilestone } from "@/service/play-and-learn/play-and-learn.service";
import type { PlayLearnMilestone, PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";

import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import IconLibrary from "../shared/icon-library";
import { PillButton, PillLink } from "../shared/pill-button";
import StepIndicator from "../shared/step-indicator";
import MilestoneDetailsCard from "./milestone-details-card";
import MilestonePreviewCard from "./milestone-preview-card";
import MilestoneSlotTabs from "./milestone-slot-tabs";

interface MilestoneFormViewProps {
  region: PlayLearnRegion;
  /** Left out to fill the next empty place. */
  milestoneId?: string;
  onSaved: () => Promise<void>;
}

const toValues = (milestone?: PlayLearnMilestone): MilestoneFormValues => ({
  title: milestone?.title ?? "",
  description: milestone?.description ?? "",
  iconName: milestone?.iconName ?? "storefront",
  status: milestone?.status ?? "live",
});

const MilestoneFormView = ({ region, milestoneId, onSaved }: MilestoneFormViewProps) => {
  const { milestones, capacity } = region;
  const [activeIndex, setActiveIndex] = useState(() =>
    milestoneId
      ? milestones.findIndex((milestone) => milestone.id === milestoneId)
      : Math.min(milestones.length, capacity - 1),
  );
  /** Unsaved changes of each place, kept while switching tabs. */
  const [drafts, setDrafts] = useState<Record<number, MilestoneFormValues>>({});
  const [isSaving, setIsSaving] = useState(false);

  const milestone = milestones[activeIndex] as PlayLearnMilestone | undefined;
  const isEdit = milestone !== undefined;
  const values = drafts[activeIndex] ?? toValues(milestone);

  const updateValues = (patch: Partial<MilestoneFormValues>) =>
    setDrafts((current) => ({ ...current, [activeIndex]: { ...values, ...patch } }));

  const handleSubmit = async () => {
    const result = milestoneFormSchema.safeParse(values);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the milestone details.");
      return;
    }

    setIsSaving(true);
    try {
      await (milestone ? updateMilestone(milestone.id, result.data) : createMilestone(region.id, result.data));
      await onSaved();
      setDrafts((current) =>
        Object.fromEntries(Object.entries(current).filter(([index]) => Number(index) !== activeIndex)),
      );
      toast.success(`${result.data.title} saved`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The milestone could not be saved.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <BreadcrumbTrail
        items={[
          { label: "Play & Learn", href: PLAY_LEARN_ROUTE },
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: isEdit ? "Configure Milestone" : "New Milestone" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={getRegionConfigRoute(region.id)} label="Back to Configure Region" />
        <StepIndicator steps={["Configure Region", "Configure Milestone"]} current={2} />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-[280px] flex-1">
          <h1 className="text-2xl font-bold text-[#1A1C1C] md:text-3xl">
            {isEdit ? "Configure Milestone" : "New Milestone Creation"}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#41493B]">
            {isEdit ? "Modify parameters for this milestone node in " : "Configure a new milestone node for "}
            <span className="font-bold text-[#1A1C1C]">{region.title}</span>, customize its scenario icon, and save it
            to the learner journey map.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PillLink tone="light" href={PLAY_LEARN_ROUTE}>
            Cancel
          </PillLink>
          {milestone && (
            <PillLink tone="lime" href={getSkillHubRoute(milestone.id)}>
              Open Skill Hub
              <ArrowRight className="h-4 w-4" />
            </PillLink>
          )}
          <PillButton disabled={isSaving} onClick={handleSubmit}>
            <Save className="h-4 w-4" />
            {isSaving ? "Saving..." : "Save Configuration"}
          </PillButton>
        </div>
      </div>

      <MilestoneSlotTabs
        configured={milestones.length}
        capacity={capacity}
        activeIndex={activeIndex}
        onChange={(index) => !isSaving && setActiveIndex(index)}
      />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-5">
          <MilestonePreviewCard
            number={region.firstNumber + activeIndex}
            position={activeIndex + 1}
            regionTitle={region.title}
            values={values}
          />
          <MilestoneDetailsCard isEdit={isEdit} values={values} onChange={updateValues} />
        </div>
        <IconLibrary
          key={activeIndex}
          title="Milestone Icon Customization"
          searchPlaceholder="Search milestone icons (e.g. train, coffee, hospital, wallet)"
          selectedName={values.iconName}
          onSelect={(icon) => updateValues({ iconName: icon.name })}
        />
      </div>
    </div>
  );
};

export default MilestoneFormView;
