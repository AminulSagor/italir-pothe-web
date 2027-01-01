import type { LucideIcon } from "lucide-react";

const ICON_TONES = {
  lime: "bg-[#ADF683] text-[#1E4F00]",
  bright: "bg-[#84FB42] text-[#1E4F00]",
  orange: "bg-[#FFDCBE] text-[#6B3D00]",
};

interface PlayStatCardProps {
  label: string;
  value: string;
  caption?: string;
  icon: LucideIcon;
  tone?: keyof typeof ICON_TONES;
}

const PlayStatCard = ({ label, value, caption, icon: Icon, tone = "bright" }: PlayStatCardProps) => {
  return (
    <div className="flex items-center justify-between gap-3 rounded-3xl border border-[#D7DCD0] bg-white px-5 py-4">
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wide text-[#1E4F00]">{label}</p>
        <p className="mt-1 text-2xl font-bold text-[#1A1C1C]">{value}</p>
        {caption && <p className="mt-0.5 text-xs text-[#41493B]">{caption}</p>}
      </div>
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${ICON_TONES[tone]}`}>
        <Icon className="h-5 w-5" />
      </span>
    </div>
  );
};

export default PlayStatCard;
