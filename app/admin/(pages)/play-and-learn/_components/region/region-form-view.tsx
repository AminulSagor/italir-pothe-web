"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CircleCheck, Save } from "lucide-react";

import { getNewMilestoneRoute, PLAY_LEARN_ROUTE } from "@/constant/play-and-learn.constant";
import { regionFormSchema, type RegionFormValues } from "@/schema/play-and-learn/region.schema";
import { createRegion, updateRegion } from "@/service/play-and-learn/play-and-learn.service";
import type { PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";

import BackPill from "../shared/back-pill";
import BreadcrumbTrail from "../shared/breadcrumb-trail";
import IconLibrary from "../shared/icon-library";
import { PillButton, PillLink } from "../shared/pill-button";
import RegionBanner from "../shared/region-banner";
import StepIndicator from "../shared/step-indicator";
import RegionDetailsCard from "./region-details-card";

interface RegionFormViewProps {
  /** Left out for a new region. */
  region?: PlayLearnRegion;
}

const RegionFormView = ({ region }: RegionFormViewProps) => {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [values, setValues] = useState<RegionFormValues>({
    title: region?.title ?? "",
    category: region?.category ?? "",
    capacity: region?.capacity ?? 3,
    status: region?.status ?? "draft",
    iconName: region?.iconName ?? "storefront",
  });

  const handleSubmit = async () => {
    const result = regionFormSchema.safeParse(values);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the region details.");
      return;
    }

    setIsSaving(true);
    try {
      if (region) {
        await updateRegion(region.id, result.data);
        toast.success(`${result.data.title} configuration saved`);
        router.push(PLAY_LEARN_ROUTE);
      } else {
        const created = await createRegion(result.data);
        toast.success(`${result.data.title} created`);
        router.push(getNewMilestoneRoute(created.id));
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The region could not be saved.");
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <BreadcrumbTrail
        items={[
          { label: "Play & Learn", href: PLAY_LEARN_ROUTE },
          { label: "Milestone Map", href: PLAY_LEARN_ROUTE },
          { label: region ? "Configure Region" : "New Region" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <BackPill href={PLAY_LEARN_ROUTE} label="Milestone Maps" />
        <StepIndicator
          steps={region ? ["Configure Region", "Configure Milestones"] : ["Create Region", "Create Milestone"]}
          current={1}
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-[280px] flex-1">
          <h1 className="text-2xl font-bold text-[#1A1C1C] md:text-3xl">
            {region ? "Configure Region" : "New Region Creation"}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#41493B]">
            {region
              ? "Customize parameters for your existing Italy Journey Region, adjust its milestone capacity and publishing status, and select a distinct scenario icon from the library."
              : "Name your new Italy Journey Region, configure its milestone capacity and initial status, and pick a distinct scenario icon from the library."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <PillLink tone="light" href={PLAY_LEARN_ROUTE}>
            Cancel
          </PillLink>
          <PillButton disabled={isSaving} onClick={handleSubmit}>
            {region ? <Save className="h-4 w-4" /> : <CircleCheck className="h-4 w-4" />}
            {isSaving ? "Saving..." : region ? "Save Configuration" : "Create Region"}
          </PillButton>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-5">
          <section className="rounded-3xl border border-[#D7DCD0] bg-white p-5 shadow-sm">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-wide text-[#41493B]">Live Map Banner Preview</p>
            <RegionBanner
              iconName={values.iconName}
              eyebrow={values.category || "Scenario category"}
              title={values.title || "Untitled Region"}
              trailing={`${region?.milestones.length ?? 0} / ${values.capacity} Nodes`}
            />
          </section>
          <RegionDetailsCard
            isEdit={region !== undefined}
            usedPlaces={region?.milestones.length ?? 0}
            values={values}
            onChange={(patch) => setValues((current) => ({ ...current, ...patch }))}
          />
        </div>
        <IconLibrary
          title={region ? "Scenario Icon Customization" : "Scenario Icon Library"}
          searchPlaceholder="Search scenario icons (e.g. train, coffee, hospital, wallet)"
          selectedName={values.iconName}
          onSelect={(icon) => setValues((current) => ({ ...current, iconName: icon.name }))}
        />
      </div>
    </div>
  );
};

export default RegionFormView;
