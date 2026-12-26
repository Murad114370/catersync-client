"use client";

import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

export default function ManagerOverview() {
  const { data, error } = useApi<Booking[]>("/api/bookings");
  const packages = useApi<unknown[]>("/api/packages/mine?limit=24");
  if (error) return <p>{error}</p>;
  if (!data || !packages.data) return <p className="animate-pulse">Loading...</p>;
  const count = (s: string) => data.filter((b) => b.status === s).length;

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {[["Packages", packages.data.length], ["Requests", data.length], ["Confirmed", count("confirmed")], ["Completed", count("completed")]].map(([label, value]) => (
        <div key={label} className="rounded-xl border bg-white p-4">
          <p>{label}</p>
          <p className="text-2xl font-bold text-primary">{value}</p>
        </div>
      ))}
    </div>
  );
}