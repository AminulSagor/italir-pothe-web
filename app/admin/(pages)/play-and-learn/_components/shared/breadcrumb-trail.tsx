import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbTrailProps {
  items: BreadcrumbItem[];
}

const BreadcrumbTrail = ({ items }: BreadcrumbTrailProps) => {
  return (
    <nav className="flex flex-wrap items-center gap-1 text-xs text-[#657069]">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={item.label} className="inline-flex items-center gap-1">
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:text-[#2E5A12]">
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "font-semibold text-[#2E5A12]" : ""}>{item.label}</span>
            )}
            {!isLast && <ChevronRight className="h-3 w-3" />}
          </span>
        );
      })}
    </nav>
  );
};

export default BreadcrumbTrail;
