import { ChevronLeft, ChevronRight } from "lucide-react";

interface TablePagerProps {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const VISIBLE_PAGES = 5;
const STEP_CLASSES =
  "inline-flex h-8 items-center gap-1 rounded-full border border-[#D7DCD0] bg-[#F3F4F3] px-3 font-bold text-[#1A1C1C] disabled:opacity-40";

const TablePager = ({ page, limit, total, totalPages, onPageChange }: TablePagerProps) => {
  const first = Math.max(1, Math.min(page - 2, totalPages - VISIBLE_PAGES + 1));
  const pages = Array.from({ length: Math.min(VISIBLE_PAGES, totalPages) }, (_, index) => first + index);
  const start = (page - 1) * limit;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs text-[#41493B]">
      <span>
        {total === 0 ? "Showing 0 items" : `Showing ${start + 1}–${Math.min(start + limit, total)} of ${total} items`}
      </span>
      <div className="flex items-center gap-1.5">
        <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={STEP_CLASSES}>
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </button>
        {pages.map((item) => (
          <button
            key={item}
            type="button"
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={`h-8 min-w-8 rounded-full border px-2 font-bold ${
              item === page
                ? "border-[#1E4F00] bg-[#1E4F00] text-white"
                : "border-[#D7DCD0] bg-[#F3F4F3] text-[#1A1C1C] hover:bg-[#EBECE9]"
            }`}
          >
            {item}
          </button>
        ))}
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className={STEP_CLASSES}
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default TablePager;
