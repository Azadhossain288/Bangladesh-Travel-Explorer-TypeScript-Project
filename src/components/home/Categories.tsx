import Link from "next/link";
import { Mountain, Waves, Landmark, Droplets, Leaf, Trees } from "lucide-react";

const categories = [
  { label: "পাহাড় ও প্রকৃতি", value: "Hill & Nature", icon: Mountain, color: "bg-primary-50 text-primary-600" },
  { label: "সমুদ্র সৈকত", value: "Beach", icon: Waves, color: "bg-blue-50 text-blue-600" },
  { label: "ঐতিহাসিক স্থান", value: "Historical", icon: Landmark, color: "bg-amber-50 text-amber-600" },
  { label: "ঝর্ণা", value: "Waterfall", icon: Droplets, color: "bg-cyan-50 text-cyan-600" },
  { label: "চা বাগান", value: "Tea Garden", icon: Leaf, color: "bg-green-50 text-green-600" },
  { label: "বন ও বন্যপ্রাণী", value: "Forest & Wildlife", icon: Trees, color: "bg-emerald-50 text-emerald-600" },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-navy-700 sm:text-3xl">ক্যাটাগরি অনুযায়ী খুঁজুন</h2>
        <p className="mt-2 text-sm text-slate-500">আপনার পছন্দের ধরন বেছে নিন এবং সেরা স্পটগুলো দেখুন</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((cat) => (
          <Link
            key={cat.value}
            href={`/explore?category=${encodeURIComponent(cat.value)}`}
            className="group flex flex-col items-center gap-3 rounded-xl border border-slate-100 bg-white p-5 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
          >
            <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${cat.color} transition-transform group-hover:scale-110`}>
              <cat.icon size={26} />
            </span>
            <span className="text-sm font-medium text-slate-700">{cat.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
