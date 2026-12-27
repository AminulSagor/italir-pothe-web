import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface RegionBannerProps {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  trailing?: string;
  action?: ReactNode;
  size?: "sm" | "lg";
}

const RegionBanner = ({ icon: Icon, eyebrow, title, trailing, action, size = "sm" }: RegionBannerProps) => {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-2xl border-2 border-[#F5C79A] bg-[#FCE5CF] ${
        size === "lg" ? "px-4 py-5" : "px-3 py-2.5"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`flex shrink-0 items-center justify-center rounded-lg bg-[#7A4A1E] text-white ${
            size === "lg" ? "h-10 w-10" : "h-8 w-8"
          }`}
        >
          <Icon className={size === "lg" ? "h-5 w-5" : "h-4 w-4"} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold uppercase tracking-wide text-[#B45309]">{eyebrow}</p>
          <p className={`truncate font-bold text-[#202420] ${size === "lg" ? "text-xl" : "text-base"}`}>
            {title}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {trailing && (
          <span className="rounded-full border border-[#DDE3DD] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#3A433C]">
            {trailing}
          </span>
        )}
        {action}
      </div>
    </div>
  );
};

export default RegionBanner;
