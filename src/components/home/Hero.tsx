"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronDown } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    img: "https://i.ibb.co/jkLSLHks/Jaflong.jpg",
    caption: "জাফলং, সিলেট",
  },
  {
    img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&q=80",
    caption: "কক্সবাজার সমুদ্র সৈকত",
  },
  {
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    caption: "সাজেক ভ্যালি, রাঙামাটি",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const t = setInterval(() => setActive((v) => (v + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(query ? `/explore?search=${encodeURIComponent(query)}` : "/explore");
  }

  return (
    <section className="relative flex h-[62vh] min-h-[440px] w-full items-center justify-center overflow-hidden sm:h-[68vh]">
      {slides.map((slide, i) => (
        <div
          key={slide.img}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <Image src={slide.img} alt={slide.caption} fill priority={i === 0} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/40 to-navy-900/60" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 text-center animate-fadeUp">
        <span className="mb-4 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
          {slides[active].caption}
        </span>
        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          আপনার পরবর্তী <span className="text-primary-400">ভ্রমণ গন্তব্য</span> খুঁজুন
        </h1>
        <p className="mt-4 max-w-xl text-sm text-slate-200 sm:text-base">
          দেশের পাহাড়, সমুদ্র সৈকত, ঝর্ণা, চা বাগান আর ঐতিহাসিক স্থান — সবকিছু এক জায়গায়।
        </p>

        <form onSubmit={handleSearch} className="mt-8 flex w-full max-w-lg overflow-hidden rounded-2xl bg-white p-1.5 shadow-xl">
          <div className="flex flex-1 items-center gap-2 px-3">
            <Search size={18} className="text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="স্পট বা জেলার নাম লিখুন..."
              className="w-full border-none py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
          <button type="submit" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-600">
            খুঁজুন
          </button>
        </form>

        <div className="mt-6 flex gap-3">
          <a href="/explore" className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-navy-700 shadow hover:bg-slate-100">
            Explore Now
          </a>
          <a href="/spots/add" className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
            Add Your Spot
          </a>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/80">
        <ChevronDown size={26} />
      </div>
    </section>
  );
}
