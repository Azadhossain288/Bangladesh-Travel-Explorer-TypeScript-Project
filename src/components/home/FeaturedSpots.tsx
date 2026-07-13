import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SpotCard from "@/components/spots/SpotCard";
import { ISpot } from "@/types";

async function getFeaturedSpots(): Promise<ISpot[]> {
  try {
    const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const res = await fetch(`${base}/api/spots?sort=rating_desc&limit=8`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export default async function FeaturedSpots() {
  const spots = await getFeaturedSpots();

  if (spots.length === 0) return null;

  return (
    <section className="bg-primary-50/40 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-navy-700 sm:text-3xl">জনপ্রিয় ও সেরা রেটেড স্পট</h2>
            <p className="mt-2 text-sm text-slate-500">ভ্রমণকারীদের সবচেয়ে পছন্দের জায়গাগুলো</p>
          </div>
          <Link href="/explore" className="hidden items-center gap-1 text-sm font-medium text-primary-700 hover:underline sm:flex">
            সব দেখুন <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {spots.map((spot) => (
            <SpotCard key={spot.id} spot={spot} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/explore" className="inline-flex items-center gap-1 text-sm font-medium text-primary-700 hover:underline">
            সব দেখুন <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
