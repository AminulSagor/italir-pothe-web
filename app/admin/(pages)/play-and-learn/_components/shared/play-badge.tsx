import type { ReactNode } from "react";

export type PlayBadgeTone = "lime" | "bright" | "gray" | "orange" | "dark";

const TONES: Record<PlayBadgeTone, string> = {
  lime: "bg-[#ADF683] text-[#1E4F00]",
  bright: "bg-[#84FB42] text-[#1E4F00]",
  gray: "border border-[#D7DCD0] bg-[#EBECE9] text-[#41493B]",
  orange: "bg-[#FFDCBE] text-[#6B3D00]",
  dark: "bg-[#1E4F00] text-white",
};

interface PlayBadgeProps {
  tone?: PlayBadgeTone;
  icon?: ReactNode;
  children: ReactNode;
}

const PlayBadge = ({ tone = "lime", icon, children }: PlayBadgeProps) => {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${TONES[tone]}`}
    >
      {icon}
      {children}
    </span>
  );
};

export default PlayBadge;
