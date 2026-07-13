import Image from "next/image";
import { Calendar, User } from "lucide-react";

const posts = [
  {
    title: "সিলেটে ৩ দিনের সেরা ভ্রমণ পরিকল্পনা",
    excerpt:
      "জাফলং, রাতারগুল সোয়াম্প ফরেস্ট ও শ্রীমঙ্গলের চা বাগান — একই ট্রিপে কীভাবে সব ঘুরবেন তার সম্পূর্ণ গাইড, বাজেট ও সময়সূচি সহ।",
    author: "ফারহানা রহমান",
    date: "১৫ জুন, ২০২৬",
    img: "https://i.ibb.co/jkLSLHks/Jaflong.jpg",
  },
  {
    title: "কম খরচে কক্সবাজার ভ্রমণের কৌশল",
    excerpt:
      "বাজেটের মধ্যে থেকেও কীভাবে কক্সবাজারে আরামদায়ক ভ্রমণ করবেন — থাকা, খাওয়া ও যাতায়াতে সাশ্রয়ের বিস্তারিত টিপস।",
    author: "ইমরান খান",
    date: "২ জুন, ২০২৬",
    img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=80",
  },
  {
    title: "বর্ষায় পাহাড়ি এলাকায় ভ্রমণের সতর্কতা",
    excerpt:
      "বর্ষা মৌসুমে সাজেক, বান্দরবান ভ্রমণে যেসব বিষয় খেয়াল রাখা জরুরি — নিরাপত্তা থেকে শুরু করে প্রস্তুতি পর্যন্ত।",
    author: "তানজিলা আক্তার",
    date: "২৮ মে, ২০২৬",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
  },
  {
    title: "সুন্দরবন ভ্রমণে যা যা সাথে নেবেন",
    excerpt: "সুন্দরবনের নৌ-ভ্রমণে আরামদায়ক ও নিরাপদ অভিজ্ঞতার জন্য প্রয়োজনীয় জিনিসপত্রের সম্পূর্ণ তালিকা।",
    author: "রাশেদুল ইসলাম",
    date: "১০ মে, ২০২৬",
    img: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=900&q=80",
  },
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-navy-700">ভ্রমণ ব্লগ ও গাইড</h1>
        <p className="mt-3 text-sm text-slate-500">অভিজ্ঞ ভ্রমণকারীদের টিপস, গাইড ও পরামর্শ</p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {posts.map((post) => (
          <article key={post.title} className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-card">
            <div className="relative h-52 w-full">
              <Image src={post.img} alt={post.title} fill className="object-cover" />
            </div>
            <div className="p-6">
              <div className="mb-3 flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
              </div>
              <h2 className="mb-2 text-lg font-semibold text-slate-800">{post.title}</h2>
              <p className="text-sm leading-relaxed text-slate-500">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
