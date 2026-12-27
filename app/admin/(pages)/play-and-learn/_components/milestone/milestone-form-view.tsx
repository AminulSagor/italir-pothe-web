"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Rocket, Save } from "lucide-react";

import Button from "@/components/UI/buttons/button";
import {
  getRegionConfigRoute,
  getSkillHubRoute,
  PLAY_LEARN_NEW_REGION_ROUTE,
  PLAY_LEARN_ROUTE,
} from "@/constant/play-and-learn.constant";
import { DRAFT_REGION } from "@/mock/play-and-learn/milestone-map.mock";
import { milestoneFormSchema, type MilestoneFormValues } from "@/schema/play-and-learn/milestone.schema";
import type { PlayLearnMilestone } from "@/types/play-and-learn/milestone-map.type";

import { findLibraryIcon } from "../../_utils/icon-library.util";
import { findRegion } from "../../_utils/milestone-lookup.util";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import IconLibrary from "../shared/icon-library";
import StepIndicator from "../shared/step-indicator";
import MilestoneDetailsCard from "./milestone-details-card";
import MilestonePreviewCard from "./milestone-preview-card";
import MilestoneSlotTabs from "./milestone-slot-tabs";

interface MilestoneFormViewProps {
  mode: "create" | "edit";
  regionId: string;
  milestoneId?: string;
}

const toValues = (milestone: PlayLearnMilestone): MilestoneFormValues =>
  milestone.configured
    ? { title: milestone.title, description: milestone.description, iconName: milestone.iconName }
    : { title: "", description: "", iconName: "storefront" };

const MilestoneFormView = ({ mode, regionId, milestoneId }: MilestoneFormViewProps) => {
  const router = useRouter();
  const isEdit = mode === "edit";
  const region = findRegion(regionId) ?? DRAFT_REGION;
  const [activeId, setActiveId] = useState(milestoneId ?? region.milestones[0].id);
  const [drafts, setDrafts] = useState<Record<string, MilestoneFormValues>>(() =>
    Object.fromEntries(region.milestones.map((milestone) => [milestone.id, toValues(milestone)])),
  );

  const activeIndex = region.milestones.findIndex((milestone) => milestone.id === activeId);
  const activeMilestone = region.milestones[activeIndex];
  const values = drafts[activeId];
  const selectedIcon = findLibraryIcon(values.iconName);
  const backHref = isEdit ? getRegionConfigRoute(region.id) : PLAY_LEARN_NEW_REGION_ROUTE;

  const updateValues = (patch: Partial<MilestoneFormValues>) =>
    setDrafts((current) => ({ ...current, [activeId]: { ...current[activeId], ...patch } }));

  const slots = region.milestones.map((milestone) => ({
    ...milestone,
    configured: milestone.configured || drafts[milestone.id].title.trim().length > 0,
  }));

  const handleSubmit = () => {
    const result = milestoneFormSchema.safeParse(values);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the milestone details.");
      return;
    }
    toast.success(isEdit ? `${values.title} configuration saved` : `${values.title} published to the journey map`);
    router.push(isEdit && activeMilestone.configured ? getSkillHubRoute(activeMilestone.id) : PLAY_LEARN_ROUTE);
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
        <BackPill href={backHref} label={isEdit ? "Back to Configure Region" : "Back to Region Setup"} />
        <StepIndicator
          steps={isEdit ? ["Configure Region", "Configure Milestones"] : ["Create Region", "Create Milestone"]}
          current={2}
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#202420] md:text-3xl">
            {isEdit ? "Configure Milestone" : "New Milestone Creation"}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#657069]">
            {isEdit ? "Modify parameters for this milestone node in " : "Configure a new milestone node for "}
            <span className="font-bold text-[#202420]">{region.title}</span>
            {isEdit
              ? ", adjust its sequence position and scenario icon, and save it to the learner journey map."
              : ", set its sequence position and scenario icon, and publish it directly to the learner journey map."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.push(backHref)}>
            Cancel
          </Button>
          <Button variant="forest" onClick={handleSubmit} className="gap-2">
            {isEdit ? <Save className="h-4 w-4" /> : <Rocket className="h-4 w-4" />}
            {isEdit ? "Save Milestone" : "Publish Milestone"}
          </Button>
        </div>
      </div>

      <MilestoneSlotTabs slots={slots} activeId={activeId} onChange={setActiveId} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-5">
          <MilestonePreviewCard
            icon={selectedIcon.icon}
            sequence={activeMilestone.sequence}
            regionTitle={region.title}
            title={values.title}
            description={values.description}
          />
          <MilestoneDetailsCard isEdit={isEdit} values={values} icon={selectedIcon.icon} onChange={updateValues} />
        </div>
        <IconLibrary
          key={activeId}
          title="Milestone Icon Customization"
          searchPlaceholder="Search 2,000 milestone icons (e.g. train, cafe, museum, euro)"
          selectedName={values.iconName}
          onSelect={(icon) => updateValues({ iconName: icon.name })}
        />
      </div>
    </div>
  );
};

export default MilestoneFormView;
