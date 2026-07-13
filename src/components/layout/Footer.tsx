import Link from "next/link";
import { Compass, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-navy-700 text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2 font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <Compass size={20} />
            </span>
            <span className="text-lg">
              Travel<span className="text-primary-400">Explorer</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            বাংলাদেশের প্রতিটি কোণের ভ্রমণ স্পট আবিষ্কার করুন, রিভিউ পড়ুন এবং নিজের ভ্রমণ কাহিনী শেয়ার করুন।
          </p>
          <div className="mt-5 flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-600 hover:bg-primary transition-colors">
              <Facebook size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-600 hover:bg-primary transition-colors">
              <Instagram size={16} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-600 hover:bg-primary transition-colors">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">দ্রুত লিংক</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-primary-400">হোম</Link></li>
            <li><Link href="/explore" className="hover:text-primary-400">স্পট খুঁজুন</Link></li>
            <li><Link href="/spots/add" className="hover:text-primary-400">স্পট যোগ করুন</Link></li>
            <li><Link href="/blog" className="hover:text-primary-400">ব্লগ</Link></li>
            <li><Link href="/about" className="hover:text-primary-400">আমাদের সম্পর্কে</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">ক্যাটাগরি</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/explore?category=Hill+%26+Nature" className="hover:text-primary-400">পাহাড় ও প্রকৃতি</Link></li>
            <li><Link href="/explore?category=Beach" className="hover:text-primary-400">সমুদ্র সৈকত</Link></li>
            <li><Link href="/explore?category=Waterfall" className="hover:text-primary-400">ঝর্ণা</Link></li>
            <li><Link href="/explore?category=Historical" className="hover:text-primary-400">ঐতিহাসিক স্থান</Link></li>
            <li><Link href="/explore?category=Tea+Garden" className="hover:text-primary-400">চা বাগান</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">যোগাযোগ</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-primary-400" />
              <span>জিন্দাবাজার, সিলেট, বাংলাদেশ</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-primary-400" />
              <a href="tel:+8801700000000" className="hover:text-primary-400">+৮৮০ ১৭০০-০০০০০০</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-primary-400" />
              <a href="mailto:hello@travelexplorer.bd" className="hover:text-primary-400">hello@travelexplorer.bd</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-600">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Bangladesh Travel Explorer. সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary-400">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary-400">Terms of Service</Link>
            <Link href="/contact" className="hover:text-primary-400">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
