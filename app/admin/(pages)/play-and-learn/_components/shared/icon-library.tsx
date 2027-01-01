"use client";

import { useMemo, useState } from "react";

import SearchInput from "@/components/UI/inputs/search-input";
import { ICON_CATEGORIES, ICON_LIBRARY_TOTAL } from "@/constant/play-and-learn-icons.constant";
import type { LibraryIcon } from "@/types/play-and-learn/icon-library.type";

import MapIcon from "./map-icon";
import PlayBadge from "./play-badge";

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

  const shownTotal = visibleCategories.reduce((sum, category) => sum + category.icons.length, 0);

  return (
    <section className="rounded-3xl border border-[#D7DCD0] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#1A1C1C]">
          {title}
          <PlayBadge>{ICON_LIBRARY_TOTAL} icons</PlayBadge>
        </h2>
        <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-b-[3px] border-[#2B6C00] bg-[#84FB42] px-3 text-xs font-bold text-[#1E4F00]">
          <MapIcon name={selectedName} className="h-3.5 w-3.5" />
          {selectedName}
        </span>
      </div>

      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder={searchPlaceholder}
        className="mt-4 bg-[#F3F4F3]"
      />

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { id: "all", label: "All", total: ICON_LIBRARY_TOTAL },
          ...ICON_CATEGORIES.map(({ id, label, icons }) => ({ id, label, total: icons.length })),
        ].map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setCategoryId(category.id)}
            className={`h-7 rounded-full border px-2.5 text-[11px] font-semibold ${
              categoryId === category.id
                ? "border-[#1E4F00] bg-[#1E4F00] text-white"
                : "border-[#D7DCD0] bg-white text-[#41493B] hover:bg-[#F3F4F3]"
            }`}
          >
            {category.label} ({category.total})
          </button>
        ))}
      </div>

      <p className="mt-3 text-[11px] text-[#41493B]">
        Showing {shownTotal} of {ICON_LIBRARY_TOTAL} icons ({visibleCategories.length} categories)
      </p>

      <div className="mt-4 max-h-[620px] space-y-4 overflow-y-auto pr-1">
        {visibleCategories.map((category) => {
          const CategoryIcon = category.icon;

          return (
            <div key={category.id} className="rounded-2xl border border-[#D7DCD0] p-3">
              <div className="flex items-center justify-between rounded-xl border-l-4 border-[#1E4F00] bg-[#F3F4F3] px-3 py-2">
                <span className="flex items-center gap-2 text-sm font-bold text-[#1A1C1C]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ADF683] text-[#1E4F00]">
                    <CategoryIcon className="h-3.5 w-3.5" />
                  </span>
                  {category.label}
                </span>
                <span className="rounded-full border border-[#D7DCD0] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#41493B]">
                  {category.icons.length} icons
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
                          ? "border-[#1E4F00] bg-[#84FB42] text-[#1E4F00] ring-2 ring-[#1E4F00]"
                          : "border-[#D7DCD0] bg-white text-[#1A1C1C] hover:border-[#1E4F00]"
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
          <p className="py-10 text-center text-sm text-[#41493B]">No icons match your search.</p>
        )}
      </div>
    </section>
  );
};

export default IconLibrary;
