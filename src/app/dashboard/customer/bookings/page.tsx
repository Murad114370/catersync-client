"use client";

import Link from "next/link";
import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

export default function MyBookings() {
  const { data, error } = useApi<Booking[]>("/api/bookings");

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!data) {
    return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;
  }
  if (!data.length) {
    return (
      <div className="rounded-xl border border-accent/40 bg-card p-6 text-center text-sm text-muted-foreground shadow-xs">
        No bookings yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-accent/40 bg-card text-card-foreground shadow-xs">
      <table className="w-full min-w-175 text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-primary/5 font-heading text-primary">
            {["Package", "Date", "Guests", "Total", "Status", "Payment", ""].map((h, i) => (
              <th key={h || `action-${i}`} className="p-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.map((b) => (
            <tr key={b._id} className="transition hover:bg-primary/[0.02]">
              <td className="p-3 font-medium text-primary">{b.packageSnapshot.name}</td>
              <td className="p-3 text-muted-foreground">
                {new Date(b.eventDate).toLocaleDateString()}
              </td>
              <td className="p-3">{b.guestCount}</td>
              <td className="p-3 font-medium text-primary">৳{b.totalAmount}</td>
              <td className="p-3 capitalize">{b.status.replace("_", " ")}</td>
              <td className="p-3 capitalize">{b.paymentStatus}</td>
              <td className="p-3 text-right">
                <Link
                  href={`/dashboard/customer/bookings/${b._id}`}
                  className="inline-flex rounded-lg bg-accent px-3 py-1 text-xs font-medium text-accent-foreground transition hover:bg-[#C99634]"
                >
                  Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}