"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CircleCheck, Save } from "lucide-react";

import Button from "@/components/UI/buttons/button";
import {
  getNewMilestoneRoute,
  PLAY_LEARN_ROUTE,
} from "@/constant/play-and-learn.constant";
import { regionFormSchema, type RegionFormValues } from "@/schema/play-and-learn/region.schema";
import { DRAFT_REGION } from "@/mock/play-and-learn/milestone-map.mock";

import { findLibraryIcon } from "../../_utils/icon-library.util";
import { findRegion } from "../../_utils/milestone-lookup.util";
import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import IconLibrary from "../shared/icon-library";
import RegionBanner from "../shared/region-banner";
import StepIndicator from "../shared/step-indicator";
import RegionDetailsCard from "./region-details-card";

interface RegionFormViewProps {
  mode: "create" | "edit";
  regionId: string;
}

const RegionFormView = ({ mode, regionId }: RegionFormViewProps) => {
  const router = useRouter();
  const region = findRegion(regionId) ?? DRAFT_REGION;
  const isEdit = mode === "edit";
  const [values, setValues] = useState<RegionFormValues>({
    title: region.title,
    category: region.category,
    capacity: region.capacity,
    status: region.status,
    iconName: region.iconName,
  });

  const selectedIcon = findLibraryIcon(values.iconName);
  const configured = region.milestones.filter((milestone) => milestone.configured).length;

  const handleSubmit = () => {
    const result = regionFormSchema.safeParse(values);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the region details.");
      return;
    }
    if (isEdit) {
      toast.success(`${values.title} configuration saved`);
      router.push(PLAY_LEARN_ROUTE);
      return;
    }
    toast.success(`${values.title} created as ${values.status === "draft" ? "draft" : "live"} region`);
    router.push(getNewMilestoneRoute(region.id));
  };

  return (
    <div className="space-y-6">
      <BreadcrumbTrail
        items={[
          { label: "Play & Learn", href: PLAY_LEARN_ROUTE },
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: isEdit ? "Configure Region" : "New Region" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={PLAY_LEARN_ROUTE} label="Milestone Maps" />
        <StepIndicator
          steps={isEdit ? ["Configure Region", "Configure Milestones"] : ["Create Region", "Create Milestone"]}
          current={1}
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#202420] md:text-3xl">
            {isEdit ? "Configure Region" : "New Region Creation"}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#657069]">
            {isEdit
              ? "Customize parameters for your existing Italy Journey Region, adjust its milestone capacity and publishing status, and select a distinct scenario icon from the library."
              : "Name your new Italy Journey Region, configure its milestone capacity and initial status, and pick a distinct scenario icon from the library."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => router.push(PLAY_LEARN_ROUTE)}>
            Cancel
          </Button>
          <Button variant="forest" onClick={handleSubmit} className="gap-2">
            {isEdit ? <Save className="h-4 w-4" /> : <CircleCheck className="h-4 w-4" />}
            {isEdit ? "Save Configuration" : "Create Region"}
          </Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-5">
          <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
              Live Map Banner Preview
            </p>
            <RegionBanner
              size="lg"
              icon={selectedIcon.icon}
              eyebrow={values.category || "Scenario category"}
              title={values.title || "Untitled Region"}
              trailing={`${isEdit ? configured : 0} / ${values.capacity} Nodes`}
            />
          </section>
          <RegionDetailsCard
            title={isEdit ? "Region Configuration" : "Region Details"}
            badge={isEdit ? "Customizable" : "Required"}
            values={values}
            onChange={(patch) => setValues((current) => ({ ...current, ...patch }))}
            labels={
              isEdit
                ? {
                    title: "Region Display Name",
                    category: "Custom Category Tag",
                    capacity: "Milestone Capacity",
                    status: "Publishing Status",
                  }
                : {
                    title: "Region Title",
                    category: "Scenario Category Tag",
                    capacity: "Target Milestones",
                    status: "Initial Status",
                  }
            }
          />
        </div>
        <IconLibrary
          title={isEdit ? "Scenario Icon Customization" : "Scenario Icon Library"}
          searchPlaceholder="Search 2,000 scenario icons (e.g. train, cafe, museum, medical, euro)"
          selectedName={values.iconName}
          onSelect={(icon) => setValues((current) => ({ ...current, iconName: icon.name }))}
        />
      </div>
    </div>
  );
};

export default RegionFormView;
