"use client";

import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

export default function ManagerOverview() {
  const { data, error } = useApi<Booking[]>("/api/bookings");
  const packages = useApi<unknown[]>("/api/packages/mine?limit=24");
  const combinedError = error || packages.error;

  if (combinedError) {
    return <p className="text-sm text-destructive">{combinedError}</p>;
  }
  if (!data || !packages.data) {
    return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;
  }

  const count = (s: string) => data.filter((b) => b.status === s).length;
  const stats = [
    ["Packages", packages.data.length],
    ["Requests", data.length],
    ["Confirmed", count("confirmed")],
    ["Completed", count("completed")],
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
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
  );
}