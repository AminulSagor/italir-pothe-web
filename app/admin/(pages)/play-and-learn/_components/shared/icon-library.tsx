"use client";

import { useMemo, useState } from "react";
import { Store } from "lucide-react";

import SearchInput from "@/components/UI/inputs/search-input";
import ToneBadge from "@/components/UI/badges/tone-badge";
import { ICON_CATEGORIES, ICON_LIBRARY_TOTAL } from "@/mock/play-and-learn/icon-library.mock";
import type { LibraryIcon } from "@/types/play-and-learn/icon-library.type";

interface IconLibraryProps {
  title: string;
  searchPlaceholder: string;
  selectedName: string;
  onSelect: (icon: LibraryIcon) => void;
}

const IconLibrary = ({ title, searchPlaceholder, selectedName, onSelect }: IconLibraryProps) => {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");

  const visibleCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase().replace(/\s+/g, "_");

    return ICON_CATEGORIES.filter((category) => categoryId === "all" || category.id === categoryId)
      .map((category) => ({
        ...category,
        icons: category.icons.filter((item) => item.name.includes(normalized)),
      }))
      .filter((category) => category.icons.length > 0);
  }, [query, categoryId]);

  const shownTotal = visibleCategories.reduce((sum, category) => sum + category.total, 0);

  return (
    <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#202420]">
          {title}
          <ToneBadge tone="lime">{ICON_LIBRARY_TOTAL.toLocaleString()} icons</ToneBadge>
        </h2>
        <span className="inline-flex h-8 items-center gap-1.5 rounded-full border-2 border-[#2E5A12] bg-[#C8F5A0] px-3 text-xs font-bold text-[#2E5A12]">
          <Store className="h-3.5 w-3.5" />
          {selectedName}
        </span>
      </div>

      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder={searchPlaceholder}
        className="mt-4 bg-[#F7F9F6]"
      />

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[{ id: "all", label: "All", total: ICON_LIBRARY_TOTAL }, ...ICON_CATEGORIES].map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setCategoryId(category.id)}
            className={`h-7 rounded-full border px-2.5 text-[11px] font-semibold ${
              categoryId === category.id
                ? "border-[#2E5A12] bg-[#2E5A12] text-white"
                : "border-[#DDE3DD] bg-white text-[#3A433C] hover:bg-[#F4F7F4]"
            }`}
          >
            {category.label} ({category.total.toLocaleString()})
          </button>
        ))}
      </div>

      <p className="mt-3 text-[11px] text-[#657069]">
        Showing {shownTotal.toLocaleString()} of {ICON_LIBRARY_TOTAL.toLocaleString()} icons (
        {visibleCategories.length} categories)
      </p>

      <div className="mt-4 max-h-[620px] space-y-4 overflow-y-auto pr-1">
        {visibleCategories.map((category) => {
          const CategoryIcon = category.icon;

          return (
            <div key={category.id} className="rounded-2xl border border-[#EEF1EE] p-3">
              <div className="flex items-center justify-between rounded-xl border-l-4 border-[#2E5A12] bg-[#F7F9F6] px-3 py-2">
                <span className="flex items-center gap-2 text-sm font-bold text-[#202420]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#C8F5A0] text-[#2E5A12]">
                    <CategoryIcon className="h-3.5 w-3.5" />
                  </span>
                  {category.label}
                </span>
                <span className="rounded-full border border-[#DDE3DD] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#3A433C]">
                  {category.total} icons
                </span>
              </div>
              <div className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-10 lg:grid-cols-12">
                {category.icons.map((item) => {
                  const Icon = item.icon;
                  const isSelected = item.name === selectedName;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      title={item.name}
                      onClick={() => onSelect(item)}
                      className={`flex aspect-square items-center justify-center rounded-lg border transition ${
                        isSelected
                          ? "border-[#2E5A12] bg-[#2E5A12] text-[#B5F27A] ring-2 ring-[#B5F27A]"
                          : "border-[#E4E9E4] bg-white text-[#202420] hover:border-[#2E5A12]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        {visibleCategories.length === 0 && (
          <p className="py-10 text-center text-sm text-[#657069]">No icons match your search.</p>
        )}
      </div>
    </section>
  );
};

export default IconLibrary;
