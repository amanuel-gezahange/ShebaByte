import "server-only";
import { cache } from "react";
import { db, dbConfigured } from "./supabase";

/* Published client reviews, read from Supabase (table layout: supabase/reviews.sql).
   Until Supabase is configured there are simply none, and the site hides the review sections. */

export type Review = { id: number; quote: string; name: string; business: string | null; role: string | null; service: string | null; rating: number; created_at: string };
export type ReviewStats = { count: number; average: number; byStar: { stars: number; count: number }[] };

// Approving a review refreshes the site at once; this is only the fallback.
const FRESH_FOR = 300;
const COLUMNS = "id, quote, name, business, role, service, rating, created_at";

function toStats(rows: { rating: number; total: number }[]): ReviewStats {
  const byStar = [5, 4, 3, 2, 1].map((stars) => ({ stars, count: rows.find((r) => r.rating === stars)?.total ?? 0 }));
  const count = byStar.reduce((n, s) => n + s.count, 0);
  return { count, average: byStar.reduce((n, s) => n + s.stars * s.count, 0) / (count || 1), byStar };
}

// A database problem must not take the website down: log it and show no reviews.
export const getReviewStats = cache(async (): Promise<ReviewStats> => {
  if (!dbConfigured) return toStats([]);
  const { data, error } = await db(FRESH_FOR).from("review_stats").select("rating, total");
  if (error) console.error("[reviews] could not load totals:", error.message);
  return toStats(data ?? []);
});

/** One page of published reviews, newest first. `page` starts at 1. */
export async function getReviews({ page = 1, perPage, stars }: { page?: number; perPage: number; stars?: number }): Promise<Review[]> {
  if (!dbConfigured) return [];
  let query = db(FRESH_FOR).from("reviews").select(COLUMNS).eq("status", "published");
  if (stars) query = query.eq("rating", stars);
  const from = (page - 1) * perPage;
  const { data, error } = await query.order("created_at", { ascending: false }).order("id", { ascending: false }).range(from, from + perPage - 1);
  if (error) console.error("[reviews] could not load reviews:", error.message);
  return (data ?? []) as Review[];
}
