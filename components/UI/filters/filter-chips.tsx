"use client";

export interface FilterChipOption<T extends string> {
  value: T;
  label: string;
}

interface FilterChipsProps<T extends string> {
  options: FilterChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

const FilterChips = <T extends string>({
  options,
  value,
  onChange,
}: FilterChipsProps<T>) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`h-8 rounded-full border px-3 text-xs font-semibold transition ${
              isActive
                ? "border-[#2E5A12] bg-[#2E5A12] text-white"
                : "border-[#DDE3DD] bg-white text-[#3A433C] hover:bg-[#F4F7F4]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default FilterChips;
