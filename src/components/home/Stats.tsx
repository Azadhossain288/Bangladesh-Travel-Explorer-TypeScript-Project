"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { MapPin, Users, Star, LayoutGrid } from "lucide-react";

const categoryLabels: Record<string, string> = {
  "Hill & Nature": "পাহাড়",
  Beach: "সৈকত",
  Historical: "ঐতিহাসিক",
  Waterfall: "ঝর্ণা",
  "Tea Garden": "চা বাগান",
  "Forest & Wildlife": "বন্যপ্রাণী",
};

export default function Stats() {
  const [chartData, setChartData] = useState<{ name: string; count: number }[]>([]);
  const [totals, setTotals] = useState({ spots: 0, categories: 0 });

  useEffect(() => {
    fetch("/api/spots?limit=24")
      .then((res) => res.json())
      .then((json) => {
        const spots = json.data || [];
        const counts: Record<string, number> = {};
        spots.forEach((s: any) => {
          counts[s.category] = (counts[s.category] || 0) + 1;
        });
        setChartData(Object.entries(counts).map(([k, v]) => ({ name: categoryLabels[k] || k, count: v })));
        setTotals({ spots: json.totalItems || spots.length, categories: Object.keys(counts).length });
      })
      .catch(() => {});
  }, []);

  const statCards = [
    { icon: MapPin, label: "মোট স্পট", value: totals.spots || "—" },
    { icon: LayoutGrid, label: "ক্যাটাগরি", value: totals.categories || "—" },
    { icon: Users, label: "ভ্রমণকারী কমিউনিটি", value: "১০০০+" },
    { icon: Star, label: "গড় রেটিং", value: "৪.৫/৫" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-navy-700 sm:text-3xl">আমাদের প্ল্যাটফর্মের পরিসংখ্যান</h2>
        <p className="mt-2 text-sm text-slate-500">সংখ্যায় বাংলাদেশ ট্রাভেল এক্সপ্লোরার</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {statCards.map((s) => (
            <div key={s.label} className="flex flex-col items-start justify-center rounded-xl border border-slate-100 bg-white p-6 shadow-card">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <s.icon size={20} />
              </span>
              <span className="text-2xl font-bold text-navy-700">{s.value}</span>
              <span className="text-sm text-slate-500">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-card">
          <h3 className="mb-4 text-sm font-semibold text-slate-600">ক্যাটাগরি অনুযায়ী স্পট সংখ্যা</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94A3B8" />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="#94A3B8" />
              <Tooltip cursor={{ fill: "#F0FDFA" }} contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0", fontSize: 12 }} />
              <Bar dataKey="count" fill="#0F766E" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
