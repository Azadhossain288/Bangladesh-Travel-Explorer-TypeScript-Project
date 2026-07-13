import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, Wallet } from "lucide-react";
import { ISpot } from "@/types";

const categoryColors: Record<string, string> = {
  "Hill & Nature": "bg-primary-50 text-primary-700",
  Beach: "bg-blue-50 text-blue-700",
  Historical: "bg-amber-50 text-amber-700",
  Waterfall: "bg-cyan-50 text-cyan-700",
  "Tea Garden": "bg-green-50 text-green-700",
  "Forest & Wildlife": "bg-emerald-50 text-emerald-700",
};

export default function SpotCard({ spot }: { spot: ISpot }) {
  return (
    <Link
      href={`/spots/${spot.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-slate-100">
        <Image
          src={spot.images[0]}
          alt={spot.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${
            categoryColors[spot.category] || "bg-slate-100 text-slate-700"
          }`}
        >
          {spot.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 line-clamp-1 text-base font-semibold text-slate-800">{spot.title}</h3>
        <p className="mb-3 line-clamp-2 flex-1 text-sm text-slate-500">{spot.shortDescription}</p>

        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin size={13} className="text-primary" /> {spot.district}
          </span>
          <span className="flex items-center gap-1">
            <Wallet size={13} className="text-accent" /> {spot.entryFee === 0 ? "ফ্রি" : `৳${spot.entryFee}`}
          </span>
          <span className="flex items-center gap-1">
            <Star size={13} className="fill-accent text-accent" /> {spot.avgRating.toFixed(1)} ({spot.reviewCount})
          </span>
        </div>

        <span className="mt-auto inline-flex items-center justify-center rounded-lg bg-primary-50 py-2 text-sm font-medium text-primary-700 transition-colors group-hover:bg-primary group-hover:text-white">
          বিস্তারিত দেখুন
        </span>
      </div>
    </Link>
  );
}
