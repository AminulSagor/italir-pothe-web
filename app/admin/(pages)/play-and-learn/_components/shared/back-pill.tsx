import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BackPillProps {
  href: string;
  label: string;
}

const BackPill = ({ href, label }: BackPillProps) => {
  return (
    <Link
      href={href}
      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#D7DCD0] bg-white px-3 text-xs font-semibold text-[#1A1C1C] hover:bg-[#F3F4F3]"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      {label}
    </Link>
  );
};

export default BackPill;
