import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type PillTone = "dark" | "forest" | "lime" | "yellow" | "light";

const SHAPE =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const TONES: Record<PillTone, string> = {
  dark: "border-b-4 border-[#082100] bg-[#1E4F00] text-white hover:bg-[#2B6C00]",
  forest: "border-b-4 border-[#1E4F00] bg-[#2B6C00] text-white hover:bg-[#1E4F00]",
  lime: "border border-b-4 border-[#2B6C00] bg-[#84FB42] text-[#1E4F00] hover:bg-[#ADF683]",
  yellow: "border border-b-[3px] border-[#6B5500] bg-[#FDE047] text-[#1A1C1C] hover:bg-[#FDE873]",
  light: "border border-b-[3px] border-[#C1C9B6] bg-white text-[#1A1C1C] hover:bg-[#F3F4F3]",
};

const SIZES = { sm: "h-9 px-4 text-xs", md: "h-11 px-6 text-sm" };

interface PillStyle {
  tone?: PillTone;
  size?: keyof typeof SIZES;
  children: ReactNode;
}

const getClasses = ({ tone = "dark", size = "md" }: Omit<PillStyle, "children">) =>
  `${SHAPE} ${TONES[tone]} ${SIZES[size]}`;

export const PillButton = ({
  tone,
  size,
  children,
  ...props
}: PillStyle & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">) => (
  <button type="button" className={getClasses({ tone, size })} {...props}>
    {children}
  </button>
);

export const PillLink = ({ tone, size, href, children }: PillStyle & { href: string }) => (
  <Link href={href} className={getClasses({ tone, size })}>
    {children}
  </Link>
);
