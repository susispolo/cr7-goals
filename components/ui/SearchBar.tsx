"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  onSearch,
  placeholder,
}: SearchBarProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const resolvedPlaceholder = placeholder ?? t.search.placeholder;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray" />
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={resolvedPlaceholder}
        className="search-input ps-12 pe-10"
        aria-label={t.search.ariaLabel}
      />
      {query && (
        <button
          onClick={handleClear}
          className="absolute end-4 top-1/2 -translate-y-1/2 text-gray hover:text-white transition-colors"
          aria-label={t.search.clearLabel}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
