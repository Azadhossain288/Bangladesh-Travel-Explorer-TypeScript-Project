"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { MessageSquareText } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { TextArea } from "@/components/ui/FormField";
import RatingStars from "@/components/ui/RatingStars";
import Button from "@/components/ui/Button";
import { IReview } from "@/types";

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days <= 0) return "আজ";
  if (days === 1) return "গতকাল";
  if (days < 30) return `${days} দিন আগে`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} মাস আগে`;
  return `${Math.floor(months / 12)} বছর আগে`;
}

export default function ReviewsSection({ spotId }: { spotId: string }) {
  const { user } = useAuth();
  const router = useRouter();
  const [reviews, setReviews] = useState<IReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadReviews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/spots/${spotId}/reviews`);
      const json = await res.json();
      setReviews(json.data || []);
    } finally {
      setLoading(false);
    }
  }, [spotId]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!user) {
      router.push(`/login?redirect=/spots/${spotId}`);
      return;
    }
    if (rating === 0) {
      setError("রেটিং দিন");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`/api/spots/${spotId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, comment }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message || "রিভিউ যোগ করতে সমস্যা হয়েছে");
        return;
      }
      setRating(0);
      setComment("");
      await loadReviews();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-navy-700">
        <MessageSquareText size={20} className="text-primary" />
        রিভিউ ও রেটিং ({reviews.length})
      </h2>

      <form onSubmit={handleSubmit} className="mb-8 rounded-xl border border-slate-100 bg-slate-50/60 p-5">
        <p className="mb-2 text-sm font-medium text-slate-700">আপনার রেটিং দিন</p>
        <RatingStars rating={rating} size={24} interactive onChange={setRating} />
        <div className="mt-4">
          <TextArea
            rows={3}
            placeholder={user ? "আপনার অভিজ্ঞতা শেয়ার করুন..." : "রিভিউ দিতে লগইন করুন"}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
        <div className="mt-3 flex justify-end">
          <Button type="submit" loading={submitting} size="sm">
            {user ? "রিভিউ জমা দিন" : "লগইন করে রিভিউ দিন"}
          </Button>
        </div>
      </form>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="skeleton h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-sm text-slate-500">এখনো কোনো রিভিউ নেই — প্রথম রিভিউটি আপনিই দিন!</p>
      ) : (
        <div className="space-y-5">
          {reviews.map((r) => (
            <div key={r.id} className="border-b border-slate-100 pb-5 last:border-0">
              <div className="mb-1 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                    {r.userName.charAt(0)}
                  </span>
                  <span className="text-sm font-medium text-slate-800">{r.userName}</span>
                </div>
                <span className="text-xs text-slate-400">{timeAgo(r.createdAt)}</span>
              </div>
              <RatingStars rating={r.rating} size={13} />
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
