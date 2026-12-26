import { LucideIcon } from "lucide-react";

export type StatTone = "lime" | "dark" | "orange" | "red" | "gray";

interface StatCardProps {
  label: string;
  value: string;
  caption?: string;
  captionTone?: "muted" | "green" | "red";
  icon: LucideIcon;
  tone?: StatTone;
}

const iconToneClasses: Record<StatTone, string> = {
  lime: "bg-[#C8F5A0] text-[#2E5A12]",
  dark: "bg-[#2E5A12] text-white",
  orange: "bg-[#FDE2CC] text-[#B45309]",
  red: "bg-[#FDE2E0] text-[#B42318]",
  gray: "bg-[#EEF0EE] text-[#4B5563]",
};

const captionToneClasses = {
  muted: "text-[#657069]",
  green: "text-[#3F7A12]",
  red: "text-[#B42318]",
};

const StatCard = ({
  label,
  value,
  caption,
  captionTone = "muted",
  icon: Icon,
  tone = "lime",
}: StatCardProps) => {
  return (
    <div className="flex items-start justify-between gap-3 rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#657069]">
          {label}
        </p>
        <p className="mt-1 text-2xl font-bold text-[#202420]">{value}</p>
        {caption && (
          <p className={`mt-1 text-xs ${captionToneClasses[captionTone]}`}>
            {caption}
          </p>
        )}
      </div>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconToneClasses[tone]}`}
      >
        <Icon className="h-5 w-5" />
      </span>
    </div>
  );
};

export default StatCard;
