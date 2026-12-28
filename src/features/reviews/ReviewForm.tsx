"use client";

import type { FormEvent } from "react";
import { toast } from "sonner";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

export function ReviewForm({ bookingId }: { bookingId: string }) {
  const { data, reload } = useApi<{ bookingId: string }[]>("/api/reviews/mine");
  if (!data) return null;
  if (data.some((r) => r.bookingId === bookingId)) {
    return <p className="text-sm text-muted-foreground">You have reviewed this event. Thank you!</p>;
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget));
    try {
      await api("/api/reviews", {
        method: "POST",
        body: JSON.stringify({ bookingId, rating: Number(v.rating), comment: v.comment }),
      });
      toast.success("Review added");
      reload();
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <select name="rating" className="rounded-lg border border-input bg-white px-3 py-2 text-primary">
        {[5, 4, 3, 2, 1].map((n) => (
          <option key={n} value={n}>
            {n} ★
          </option>
        ))}
      </select>
      <textarea
        name="comment"
        required
        minLength={5}
        placeholder="Your review"
        className="w-full rounded-lg border border-input bg-white p-3 text-foreground"
      />
      <button
        type="submit"
        className="rounded-lg bg-accent px-4 py-2 font-medium text-accent-foreground transition hover:bg-[#C99634]"
      >
        Submit Review
      </button>
    </form>
  );
}