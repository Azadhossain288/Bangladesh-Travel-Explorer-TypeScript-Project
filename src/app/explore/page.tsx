"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CompassIcon, SearchX } from "lucide-react";
import SpotCard from "@/components/spots/SpotCard";
import { SpotGridSkeleton } from "@/components/spots/SpotCardSkeleton";
import FilterBar, { Filters } from "@/components/spots/FilterBar";
import Pagination from "@/components/spots/Pagination";
import Button from "@/components/ui/Button";
import { ISpot } from "@/types";

function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [filters, setFilters] = useState<Filters>({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    division: searchParams.get("division") || "",
    minRating: searchParams.get("minRating") || "",
    sort: searchParams.get("sort") || "newest",
  });
  const [page, setPage] = useState(1);
  const [spots, setSpots] = useState<ISpot[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const fetchSpots = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.search) params.set("search", filters.search);
    if (filters.category) params.set("category", filters.category);
    if (filters.division) params.set("division", filters.division);
    if (filters.minRating) params.set("minRating", filters.minRating);
    params.set("sort", filters.sort);
    params.set("page", String(page));
    params.set("limit", "12");

    try {
      const res = await fetch(`/api/spots?${params.toString()}`);
      const json = await res.json();
      setSpots(json.data || []);
      setTotalPages(json.totalPages || 1);
      setTotalItems(json.totalItems || 0);
    } catch {
      setSpots([]);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchSpots();
  }, [fetchSpots]);

  useEffect(() => {
    setPage(1);
  }, [filters.search, filters.category, filters.division, filters.minRating, filters.sort]);

  function handleFilterChange(next: Filters) {
    setFilters(next);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
          <CompassIcon size={22} />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-navy-700">স্পট এক্সপ্লোর করুন</h1>
          <p className="text-sm text-slate-500">বাংলাদেশের সেরা ভ্রমণ স্পটগুলো খুঁজুন ও ফিল্টার করুন</p>
        </div>
      </div>

      <div className="mb-8">
        <FilterBar filters={filters} onChange={handleFilterChange} resultCount={totalItems} />
      </div>

      {loading ? (
        <SpotGridSkeleton count={8} />
      ) : spots.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-20 text-center">
          <SearchX size={40} className="mb-4 text-slate-300" />
          <h3 className="mb-1 font-semibold text-slate-700">কোনো স্পট পাওয়া যায়নি</h3>
          <p className="mb-5 text-sm text-slate-500">অন্য কীওয়ার্ড বা ফিল্টার দিয়ে আবার চেষ্টা করুন</p>
          <Button
            variant="outline"
            onClick={() => setFilters({ search: "", category: "", division: "", minRating: "", sort: "newest" })}
          >
            ফিল্টার রিসেট করুন
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {spots.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10"><SpotGridSkeleton /></div>}>
      <ExploreContent />
    </Suspense>
  );
}
