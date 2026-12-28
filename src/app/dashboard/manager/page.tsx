"use client";

import Link from "next/link";
import type { Booking } from "@/features/bookings/types";
import { RoleStats } from "@/features/dashboard/RoleStats";
import { useApi } from "@/hooks/useApi";

export default function ManagerOverviewPage() {
  const bookings = useApi<Booking[]>("/api/bookings");
  const notes = useApi<{ _id: string; message: string }[]>("/api/notifications");

  return (
    <div className="space-y-6 text-[#1B2E40]">
      <RoleStats role="manager" />

      <section className="rounded-xl border border-slate-200 bg-card p-4">
        <h2 className="mb-3 text-xl font-semibold text-[#1B2E40]">Recent Bookings</h2>
        {bookings.error && <p className="text-sm text-red-700">{bookings.error}</p>}
        {bookings.data?.length === 0 && (
          <p className="text-sm text-slate-500">No bookings yet.</p>
        )}
        <div className="divide-y divide-slate-200">
          {bookings.data?.slice(0, 5).map((b) => (
            <Link
              key={b._id}
              href={`/dashboard/manager/bookings`}
              className="flex items-center justify-between gap-3 py-2.5 text-sm transition hover:text-[#D8A643]"
            >
              <span className="font-medium">{b.packageSnapshot.name}</span>
              <span className="rounded-full bg-[#D8A643]/20 px-2.5 py-0.5 text-xs font-medium capitalize text-[#1B2E40]">
                {b.status.replace("_", " ")}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-card p-4">
        <h2 className="mb-3 text-xl font-semibold text-[#1B2E40]">Notifications</h2>
        {notes.data?.length === 0 && (
          <p className="text-sm text-slate-500">No notifications.</p>
        )}
        <div className="divide-y divide-slate-200">
          {notes.data?.slice(0, 5).map((n) => (
            <p key={n._id} className="py-2.5 text-sm text-slate-700">
              {n.message}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}