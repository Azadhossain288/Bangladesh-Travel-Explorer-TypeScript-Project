import SpotCard from "@/components/spots/SpotCard";
import { ISpot } from "@/types";

export default function RelatedSpots({ spots }: { spots: ISpot[] }) {
  if (spots.length === 0) return null;
  return (
    <div>
      <h2 className="mb-5 text-lg font-bold text-navy-700">একই ধরনের অন্যান্য স্পট</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {spots.map((s) => (
          <SpotCard key={s.id} spot={s} />
        ))}
      </div>
    </div>
  );
}
