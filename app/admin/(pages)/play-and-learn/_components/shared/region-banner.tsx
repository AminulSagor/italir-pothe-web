import type { ReactNode } from "react";

import MapIcon from "./map-icon";

interface RegionBannerProps {
  iconName: string;
  eyebrow: string;
  title: string;
  trailing: string;
  action?: ReactNode;
}

const RegionBanner = ({ iconName, eyebrow, title, trailing, action }: RegionBannerProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border-2 border-b-4 border-[#FFB870] bg-[#FFE7D2] px-4 py-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#874E00] text-white">
          <MapIcon name={iconName} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-bold uppercase tracking-wide text-[#6B3D00]">{eyebrow}</p>
          <p className="truncate text-xl font-semibold leading-tight text-[#1A1C1C]">{title}</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="rounded-full border border-[#FFB870] bg-white px-2.5 py-1 text-[11px] font-bold text-[#6B3D00]">
          {trailing}
        </span>
        {action}
      </div>
    </div>
  );
};

export default RegionBanner;
