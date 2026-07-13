import { notFound } from "next/navigation";
import { MapPin, Wallet, CalendarClock, Star, Car, BedDouble, User } from "lucide-react";
import ImageGallery from "@/components/spots/ImageGallery";
import ReviewsSection from "@/components/spots/ReviewsSection";
import RelatedSpots from "@/components/spots/RelatedSpots";
import RatingStars from "@/components/ui/RatingStars";
import { ISpot } from "@/types";

async function getSpot(id: string): Promise<ISpot | null> {
  try {
    const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const res = await fetch(`${base}/api/spots/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

async function getRelatedSpots(category: string, excludeId: string): Promise<ISpot[]> {
  try {
    const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const res = await fetch(`${base}/api/spots?category=${encodeURIComponent(category)}&limit=5`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return (json.data || []).filter((s: ISpot) => s.id !== excludeId).slice(0, 4);
  } catch {
    return [];
  }
}

export default async function SpotDetailsPage({ params }: { params: { id: string } }) {
  const spot = await getSpot(params.id);
  if (!spot) notFound();

  const related = await getRelatedSpots(spot.category, spot.id);

  const keyInfo = [
    { icon: MapPin, label: "লোকেশন", value: `${spot.district}, ${spot.division}` },
    { icon: Wallet, label: "প্রবেশ ফি", value: spot.entryFee === 0 ? "ফ্রি প্রবেশ" : `৳${spot.entryFee}` },
    { icon: CalendarClock, label: "সেরা সময়", value: spot.bestTimeToVisit },
    ...(spot.howToReach ? [{ icon: Car, label: "কীভাবে যাবেন", value: spot.howToReach }] : []),
    ...(spot.whereToStay ? [{ icon: BedDouble, label: "কোথায় থাকবেন", value: spot.whereToStay }] : []),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="mb-2 inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
          {spot.category}
        </span>
        <h1 className="text-2xl font-bold text-navy-700 sm:text-3xl">{spot.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1"><MapPin size={15} className="text-primary" /> {spot.district}, {spot.division}</span>
          <span className="flex items-center gap-1">
            <RatingStars rating={spot.avgRating} size={14} /> {spot.avgRating.toFixed(1)} ({spot.reviewCount} রিভিউ)
          </span>
          <span className="flex items-center gap-1"><User size={15} /> যোগ করেছেন {spot.createdBy.name}</span>
        </div>
      </div>

      <ImageGallery images={spot.images} title={spot.title} />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <section className="mb-10">
            <h2 className="mb-3 text-lg font-bold text-navy-700">বিবরণ / Overview</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">{spot.fullDescription}</p>
          </section>

          <section className="mb-10 border-t border-slate-100 pt-8">
            <ReviewsSection spotId={spot.id} />
          </section>
        </div>

        <aside>
          <div className="sticky top-24 rounded-xl border border-slate-100 bg-white p-5 shadow-card">
            <h3 className="mb-4 text-sm font-semibold text-slate-700">মূল তথ্য / Key Information</h3>
            <ul className="space-y-4">
              {keyInfo.map((item) => (
                <li key={item.label} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <item.icon size={16} />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">{item.label}</p>
                    <p className="text-sm font-medium text-slate-700">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-14 border-t border-slate-100 pt-10">
        <RelatedSpots spots={related} />
      </div>
    </div>
  );
}
