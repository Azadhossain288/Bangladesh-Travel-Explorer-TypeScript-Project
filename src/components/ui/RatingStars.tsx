"use client";

import { Star } from "lucide-react";
import clsx from "clsx";

interface RatingStarsProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  onChange?: (value: number) => void;
}

export default function RatingStars({ rating, size = 16, interactive = false, onChange }: RatingStarsProps) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onChange?.(star)}
          className={clsx(!interactive && "cursor-default")}
          aria-label={`${star} star`}
        >
          <Star
            size={size}
            className={clsx(
              star <= Math.round(rating) ? "fill-accent text-accent" : "fill-slate-200 text-slate-200",
              interactive && "transition-transform hover:scale-110"
            )}
          />
        </button>
      ))}
    </div>
  );
}
