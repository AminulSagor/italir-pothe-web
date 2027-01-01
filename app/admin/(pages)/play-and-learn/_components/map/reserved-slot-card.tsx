import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

interface ReservedSlotCardProps {
  number: number;
  href: string;
}

const ReservedSlotCard = ({ number, href }: ReservedSlotCardProps) => {
  return (
    <div className="flex h-full flex-col rounded-[28px] border-2 border-dashed border-[#C1C9B6] bg-[#FAFBFA] p-4">
      <div className="flex flex-1 flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[#C1C9B6] bg-white text-[#717A69]">
          <Lock className="h-5 w-5" />
        </span>
        <span className="mt-2 rounded-full border border-dashed border-[#C1C9B6] bg-[#EBECE9] px-3 py-0.5 text-[11px] font-bold text-[#41493B]">
          {number} · Unconfigured
        </span>
        <p className="mt-2 text-xs text-[#41493B]">Reserved slot awaiting title, scenario icon, and content setup.</p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-dashed border-[#C1C9B6] pt-3 text-xs">
        <span className="font-bold text-[#41493B]">Awaiting setup</span>
        <Link href={href} className="inline-flex items-center gap-1 font-bold text-[#1E4F00] hover:underline">
          Configure Milestone
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default ReservedSlotCard;
