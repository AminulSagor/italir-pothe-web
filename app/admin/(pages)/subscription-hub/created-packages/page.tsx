"use client";

import Link from "next/link";
import { BadgeCheck, Languages } from "lucide-react";

import PageHeader from "@/components/UI/headers/page-header";

import PackageStats from "../_components/packages/package-stats";
import PackagesTable from "../_components/packages/packages-table";
import { useCreditPackages } from "../_hooks/use-credit-packages";

const linkClasses =
  "inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition";

export default function CreatedPackagesPage() {
  const {
    configs,
    rows,
    counts,
    track,
    setTrack,
    status,
    setStatus,
    search,
    setSearch,
    toggleActive,
  } = useCreditPackages();

  return (
    <div className="space-y-6">
      <p className="text-xs text-[#657069]">
        Store <span className="mx-1">›</span> Subscription Hub{" "}
        <span className="mx-1">›</span>
        <span className="font-semibold text-[#2E5A12]">Created Packages</span>
      </p>

      <PageHeader
        title="Created Credit Packages"
        description="Unified table view of all published CEFR Level Test and CILS Exam credit packages, volume discounts, and storefront availability."
        actions={
          <>
            <Link
              href="/admin/subscription-hub/created-packages/cefr-pricing"
              className={`${linkClasses} border border-[#C9D4CC] bg-white text-[#202420] hover:bg-[#F4F7F4]`}
            >
              <Languages className="h-4 w-4" />
              Configure CEFR Tiers
            </Link>
            <Link
              href="/admin/subscription-hub/created-packages/cils-pricing"
              className={`${linkClasses} bg-[#2E5A12] text-white hover:bg-[#244A0D]`}
            >
              <BadgeCheck className="h-4 w-4" />
              Configure CILS Tiers
            </Link>
          </>
        }
      />

      <PackageStats counts={counts} configs={configs} />

      <PackagesTable
        rows={rows}
        counts={counts}
        track={track}
        onTrackChange={setTrack}
        status={status}
        onStatusChange={setStatus}
        search={search}
        onSearchChange={setSearch}
        onToggleActive={toggleActive}
      />
    </div>
  );
}
