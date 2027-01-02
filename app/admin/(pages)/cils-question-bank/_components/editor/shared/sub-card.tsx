import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface SubCardProps {
  icon: LucideIcon;
  title: string;
  badge?: ReactNode;
  children: ReactNode;
}

const SubCard = ({ icon: Icon, title, badge, children }: SubCardProps) => (
  <div className="rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <p className="flex items-center gap-2 text-sm font-bold text-[#202420]">
        <Icon className="h-4 w-4 text-[#2E5A12]" />
        {title}
      </p>
      {badge}
    </div>
    <div className="space-y-3">{children}</div>
  </div>
);

export default SubCard;
