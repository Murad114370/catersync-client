"use client";

import Link from "next/link";
import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

export default function CustomerOverview() {
  const { data, error } = useApi<Booking[]>("/api/bookings");
  const notes = useApi<{ _id: string; message: string }[]>("/api/notifications");

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!data) return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;

  const count = (...s: string[]) => data.filter((b) => s.includes(b.status)).length;
  const paid = data
    .filter((b) => b.paymentStatus === "paid")
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const stats = [
    ["Total Bookings", data.length],
    ["Pending", count("pending")],
    ["Confirmed", count("confirmed", "preparation", "in_progress")],
    ["Completed", count("completed")],
    ["Total Paid", `৳${paid}`],
  ] as const;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-accent/40 bg-card p-4 text-card-foreground shadow-xs"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {label}
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-primary">{value}</p>
          </div>
        ))}
      </div>

      <section className="space-y-2 rounded-xl border border-accent/40 bg-card p-5 text-card-foreground shadow-xs">
        <h2 className="font-heading text-xl font-semibold text-primary">Recent Bookings</h2>
        {data.length === 0 && (
          <p className="text-sm text-muted-foreground">No bookings yet.</p>
        )}
        <div className="divide-y divide-border">
          {data.slice(0, 5).map((b) => (
            <Link
              key={b._id}
              href={`/dashboard/customer/bookings/${b._id}`}
              className="flex items-center justify-between py-2.5 text-sm transition hover:text-accent"
            >
              <span className="font-medium text-primary">{b.packageSnapshot.name}</span>
              <span className="capitalize text-muted-foreground">
                {b.status.replace("_", " ")}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-2 rounded-xl border border-accent/40 bg-card p-5 text-card-foreground shadow-xs">
        <h2 className="font-heading text-xl font-semibold text-primary">Notifications</h2>
        {notes.error && (
          <p className="text-sm text-destructive">{notes.error}</p>
        )}
        {!notes.data && !notes.error && (
          <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>
        )}
        {notes.data && notes.data.length === 0 && (
          <p className="text-sm text-muted-foreground">No notifications yet.</p>
        )}
        <div className="divide-y divide-border">
          {notes.data?.slice(0, 5).map((n) => (
            <p key={n._id} className="py-2.5 text-sm text-foreground">
              {n.message}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}