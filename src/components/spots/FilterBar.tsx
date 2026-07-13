"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { Select } from "@/components/ui/FormField";
import { SPOT_CATEGORIES, DIVISIONS } from "@/lib/validators";

export interface Filters {
  search: string;
  category: string;
  division: string;
  minRating: string;
  sort: string;
}

const categoryLabels: Record<string, string> = {
  "Hill & Nature": "পাহাড় ও প্রকৃতি",
  Beach: "সমুদ্র সৈকত",
  Historical: "ঐতিহাসিক স্থান",
  Waterfall: "ঝর্ণা",
  "Tea Garden": "চা বাগান",
  "Forest & Wildlife": "বন ও বন্যপ্রাণী",
};

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  resultCount?: number;
}

export default function FilterBar({ filters, onChange, resultCount }: FilterBarProps) {
  const update = (key: keyof Filters, value: string) => onChange({ ...filters, [key]: value });

  const hasActiveFilters = filters.category || filters.division || filters.minRating || filters.search;

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-card sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="স্পট, জেলা বা বিবরণ খুঁজুন..."
            className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-auto lg:shrink-0">
          <Select
            value={filters.category}
            onChange={(e) => update("category", e.target.value)}
            placeholder="সব ক্যাটাগরি"
            options={SPOT_CATEGORIES.map((c) => ({ value: c, label: categoryLabels[c] }))}
          />
          <Select
            value={filters.division}
            onChange={(e) => update("division", e.target.value)}
            placeholder="সব বিভাগ"
            options={DIVISIONS.map((d) => ({ value: d, label: d }))}
          />
          <Select
            value={filters.minRating}
            onChange={(e) => update("minRating", e.target.value)}
            placeholder="সব রেটিং"
            options={[
              { value: "4", label: "৪+ রেটিং" },
              { value: "3", label: "৩+ রেটিং" },
              { value: "2", label: "২+ রেটিং" },
            ]}
          />
          <Select
            value={filters.sort}
            onChange={(e) => update("sort", e.target.value)}
            options={[
              { value: "newest", label: "নতুন" },
              { value: "rating_desc", label: "সেরা রেটিং" },
              { value: "price_asc", label: "কম দাম আগে" },
              { value: "price_desc", label: "বেশি দাম আগে" },
            ]}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <SlidersHorizontal size={13} /> {resultCount ?? 0} টি ফলাফল পাওয়া গেছে
        </span>
        {hasActiveFilters && (
          <button
            onClick={() => onChange({ search: "", category: "", division: "", minRating: "", sort: "newest" })}
            className="flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
          >
            <X size={13} /> ফিল্টার রিসেট করুন
          </button>
        )}
      </div>
    </div>
  );
}
