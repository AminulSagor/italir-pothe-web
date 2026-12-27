"use client";

import { useState } from "react";

export const usePaginated = <T,>(items: T[], pageSize: number) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);
  const summary =
    items.length === 0
      ? "Showing 0 items"
      : `Showing ${start + 1}–${start + pageItems.length} of ${items.length} items`;

  return { page: currentPage, setPage, totalPages, pageItems, start, summary };
};
