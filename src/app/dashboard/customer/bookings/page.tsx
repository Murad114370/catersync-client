"use client";

import Link from "next/link";
import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

export default function MyBookings() {
  const { data, error } = useApi<Booking[]>("/api/bookings");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  if (!data.length) return <p>No bookings yet.</p>;

  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <table className="w-full min-w-175 text-left">
        <thead>
          <tr className="border-b">
            {["Package", "Date", "Guests", "Total", "Status", "Payment", ""].map((h) => <th key={h} className="p-3">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map((b) => (
            <tr key={b._id} className="border-b">
              <td className="p-3">{b.packageSnapshot.name}</td>
              <td className="p-3">{new Date(b.eventDate).toLocaleDateString()}</td>
              <td className="p-3">{b.guestCount}</td>
              <td className="p-3">৳{b.totalAmount}</td>
              <td className="p-3 capitalize">{b.status.replace("_", " ")}</td>
              <td className="p-3 capitalize">{b.paymentStatus}</td>
              <td className="p-3"><Link href={`/dashboard/customer/bookings/${b._id}`} className="underline">Details</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}