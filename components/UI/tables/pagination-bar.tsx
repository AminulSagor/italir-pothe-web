"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationBarProps {
  page: number;
  totalPages: number;
  summary: string;
  onPageChange: (page: number) => void;
}

const PaginationBar = ({
  page,
  totalPages,
  summary,
  onPageChange,
}: PaginationBarProps) => {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs text-[#657069]">
      <span>{summary}</span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 font-semibold disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </button>
        {pages.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            className={`h-8 w-8 rounded-full text-xs font-bold ${
              item === page
                ? "bg-[#2E5A12] text-white"
                : "text-[#3A433C] hover:bg-[#F4F7F4]"
            }`}
          >
            {item}
          </button>
        ))}
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DDE3DD] px-3 font-semibold disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default PaginationBar;
