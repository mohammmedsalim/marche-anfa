"use client";

import { Star } from "lucide-react";
import type { Review } from "@/types";
import { averageRating } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md";
}

export function StarRating({ rating, size = "sm" }: StarRatingProps) {
  const sizeClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} sur 5 étoiles`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClass} ${
            star <= Math.round(rating)
              ? "fill-gold text-gold"
              : "fill-muted text-muted"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

interface ReviewsListProps {
  reviews: Review[];
}

export function ReviewsList({ reviews }: ReviewsListProps) {
  const avg = averageRating(reviews.map((r) => r.rating));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="text-4xl font-bold text-anfa-green dark:text-gold">{avg}</span>
        <div>
          <StarRating rating={avg} size="md" />
          <p className="text-sm text-muted-foreground mt-1">
            {reviews.length} avis client{reviews.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>
      <div className="space-y-4">
        {reviews.map((review) => (
          <article key={review.id} className="rounded-lg border border-border p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-medium">{review.author}</span>
              <time className="text-xs text-muted-foreground" dateTime={review.date}>
                {new Date(review.date).toLocaleDateString("fr-CA")}
              </time>
            </div>
            <StarRating rating={review.rating} />
            <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
