"use client";

import Link from "next/link";
import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

export default function CustomerOverview() {
  const { data, error } = useApi<Booking[]>("/api/bookings");
  const notes = useApi<{ _id: string; message: string }[]>("/api/notifications");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;

  const count = (...s: string[]) => data.filter((b) => s.includes(b.status)).length;
  const paid = data.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.totalAmount, 0);
  const stats = [
    ["Total Bookings", data.length],
    ["Pending", count("pending")],
    ["Confirmed", count("confirmed", "preparation", "in_progress")],
    ["Completed", count("completed")],
    ["Total Paid", `৳${paid}`],
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-white p-4">
            <p className="text-sm">{label}</p>
            <p className="text-2xl font-bold text-primary">{value}</p>
          </div>
        ))}
      </div>
      <section>
        <h2 className="text-xl font-semibold">Recent Bookings</h2>
        {data.length === 0 && <p>No bookings yet.</p>}
        {data.slice(0, 5).map((b) => (
          <Link key={b._id} href={`/dashboard/customer/bookings/${b._id}`} className="flex justify-between border-b py-2">
            <span>{b.packageSnapshot.name}</span>
            <span className="capitalize">{b.status.replace("_", " ")}</span>
          </Link>
        ))}
      </section>
      <section>
        <h2 className="text-xl font-semibold">Notifications</h2>
        {notes.data?.slice(0, 5).map((n) => <p key={n._id} className="border-b py-2">{n.message}</p>)}
      </section>
    </>
  );
}