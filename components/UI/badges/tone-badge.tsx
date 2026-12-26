import { ReactNode } from "react";

export type BadgeTone = "lime" | "green" | "red" | "orange" | "gray" | "dark";

interface ToneBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  lime: "bg-[#C8F5A0] text-[#2E5A12]",
  green: "bg-[#E3F6D5] text-[#2E5A12]",
  red: "bg-[#FDE2E0] text-[#B42318]",
  orange: "bg-[#FDE9D6] text-[#B45309]",
  gray: "bg-[#EEF0EE] text-[#4B5563]",
  dark: "bg-[#2E5A12] text-white",
};

const ToneBadge = ({
  children,
  tone = "lime",
  icon,
  className = "",
}: ToneBadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${toneClasses[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
};

export default ToneBadge;
