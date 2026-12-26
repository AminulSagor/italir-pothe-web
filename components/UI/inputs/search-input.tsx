"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}: SearchInputProps) => {
  return (
    <label
      className={`flex h-10 items-center gap-2 rounded-full border border-[#DDE3DD] bg-white px-4 text-sm text-[#657069] focus-within:border-[#2E5A12] ${className}`}
    >
      <Search className="h-4 w-4 shrink-0" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-[#202420] outline-none placeholder:text-[#9AA39C]"
      />
    </label>
  );
};

export default SearchInput;
