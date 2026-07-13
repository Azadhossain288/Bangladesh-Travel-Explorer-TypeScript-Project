import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    slug: "sylhet-3-day-itinerary",
    title: "সিলেটে ৩ দিনের সেরা ভ্রমণ পরিকল্পনা",
    excerpt: "জাফলং, রাতারগুল ও চা বাগান — একই ট্রিপে কীভাবে সব ঘুরবেন তার সম্পূর্ণ গাইড।",
    date: "১৫ জুন, ২০২৬",
    img: "https://i.ibb.co/jkLSLHks/Jaflong.jpg",
  },
  {
    slug: "coxs-bazar-budget-guide",
    title: "কম খরচে কক্সবাজার ভ্রমণের কৌশল",
    excerpt: "বাজেটের মধ্যে থেকেও কীভাবে কক্সবাজারে আরামদায়ক ভ্রমণ করবেন, রইল বিস্তারিত টিপস।",
    date: "২ জুন, ২০২৬",
    img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
  },
  {
    slug: "monsoon-travel-safety",
    title: "বর্ষায় পাহাড়ি এলাকায় ভ্রমণের সতর্কতা",
    excerpt: "বর্ষা মৌসুমে সাজেক, বান্দরবান ভ্রমণে যেসব বিষয় খেয়াল রাখা জরুরি।",
    date: "২৮ মে, ২০২৬",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
];

export default function BlogHighlights() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-navy-700 sm:text-3xl">সাম্প্রতিক ভ্রমণ টিপস</h2>
          <p className="mt-2 text-sm text-slate-500">অভিজ্ঞ ভ্রমণকারীদের গাইড ও পরামর্শ</p>
        </div>
        <Link href="/blog" className="hidden items-center gap-1 text-sm font-medium text-primary-700 hover:underline sm:flex">
          সব পোস্ট <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog`}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div className="relative h-44 w-full overflow-hidden">
              <Image src={post.img} alt={post.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
                <Calendar size={13} /> {post.date}
              </span>
              <h3 className="mb-2 line-clamp-2 font-semibold text-slate-800">{post.title}</h3>
              <p className="line-clamp-2 flex-1 text-sm text-slate-500">{post.excerpt}</p>
              <span className="mt-4 text-sm font-medium text-primary-700">আরও পড়ুন →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
