"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { LayoutList, Eye, Trash2, PlusCircle, Star } from "lucide-react";
import Button from "@/components/ui/Button";

interface MySpot {
  id: string;
  title: string;
  category: string;
  division: string;
  district: string;
  entryFee: number;
  images: string[];
  avgRating: number;
  reviewCount: number;
  createdAt: string;
}

export default function ManageSpotsPage() {
  const [spots, setSpots] = useState<MySpot[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const loadSpots = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/spots/my-spots");
      const json = await res.json();
      setSpots(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSpots();
  }, [loadSpots]);

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await fetch(`/api/spots/${id}`, { method: "DELETE" });
      setSpots((prev) => prev.filter((s) => s.id !== id));
      setConfirmId(null);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
            <LayoutList size={22} />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-navy-700">আমার স্পট ম্যানেজ করুন</h1>
            <p className="text-sm text-slate-500">আপনার যোগ করা সব স্পট এখানে দেখুন ও পরিচালনা করুন</p>
          </div>
        </div>
        <Link href="/spots/add">
          <Button className="whitespace-nowrap">
            <PlusCircle size={16} /> নতুন স্পট
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : spots.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-20 text-center">
          <LayoutList size={40} className="mb-4 text-slate-300" />
          <h3 className="mb-1 font-semibold text-slate-700">আপনি এখনো কোনো স্পট যোগ করেননি</h3>
          <p className="mb-5 text-sm text-slate-500">আপনার ঘোরা প্রথম জায়গাটি এখনই যোগ করুন</p>
          <Link href="/spots/add">
            <Button>
              <PlusCircle size={16} /> স্পট যোগ করুন
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-xl border border-slate-100 bg-white shadow-card lg:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">স্পট</th>
                  <th className="px-5 py-3">ক্যাটাগরি</th>
                  <th className="px-5 py-3">লোকেশন</th>
                  <th className="px-5 py-3">ফি</th>
                  <th className="px-5 py-3">রেটিং</th>
                  <th className="px-5 py-3 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody>
                {spots.map((spot) => (
                  <tr key={spot.id} className="border-t border-slate-100">
                    <td className="flex items-center gap-3 px-5 py-3">
                      <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        <Image src={spot.images[0]} alt={spot.title} fill className="object-cover" />
                      </div>
                      <span className="font-medium text-slate-800">{spot.title}</span>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{spot.category}</td>
                    <td className="px-5 py-3 text-slate-600">{spot.district}, {spot.division}</td>
                    <td className="px-5 py-3 text-slate-600">{spot.entryFee === 0 ? "ফ্রি" : `৳${spot.entryFee}`}</td>
                    <td className="px-5 py-3 text-slate-600">
                      <span className="flex items-center gap-1">
                        <Star size={13} className="fill-accent text-accent" /> {spot.avgRating.toFixed(1)} ({spot.reviewCount})
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/spots/${spot.id}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                          title="View"
                        >
                          <Eye size={16} />
                        </Link>
                        {confirmId === spot.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleDelete(spot.id)}
                              disabled={deletingId === spot.id}
                              className="rounded-lg bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-700"
                            >
                              নিশ্চিত?
                            </button>
                            <button onClick={() => setConfirmId(null)} className="rounded-lg border border-slate-200 px-2 py-1 text-xs">
                              বাতিল
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmId(spot.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="space-y-4 lg:hidden">
            {spots.map((spot) => (
              <div key={spot.id} className="flex gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-card">
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  <Image src={spot.images[0]} alt={spot.title} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-slate-800">{spot.title}</h3>
                  <p className="text-xs text-slate-500">{spot.category} • {spot.district}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <Star size={12} className="fill-accent text-accent" /> {spot.avgRating.toFixed(1)} ({spot.reviewCount})
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Link href={`/spots/${spot.id}`} className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                      দেখুন
                    </Link>
                    {confirmId === spot.id ? (
                      <button
                        onClick={() => handleDelete(spot.id)}
                        className="rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white"
                      >
                        নিশ্চিত করুন
                      </button>
                    ) : (
                      <button
                        onClick={() => setConfirmId(spot.id)}
                        className="rounded-lg border border-red-200 px-3 py-1 text-xs font-medium text-red-600"
                      >
                        ডিলিট
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
