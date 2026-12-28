"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

type Row = {
  _id: string; status: string; paymentStatus: string; eventDate: string; location: string;
  guestCount: number; totalAmount: number; note: string;
  packageSnapshot: { name: string };
  customer?: { name: string }; manager?: { name: string };
  reportedIssue?: { message: string; resolved: boolean };
};
const input = "rounded-lg border border-input bg-card px-3 py-2";

export default function AdminBookings() {
  const [filters, setFilters] = useState({ search: "", managerId: "", date: "", status: "", paymentStatus: "" });
  const managers = useApi<{ _id: string; name: string }[]>("/api/admin/users?role=manager");
  const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
  const { data, error, reload } = useApi<Row[]>(`/api/admin/bookings?${query}`);
  const set = (key: string, value: string) => setFilters((f) => ({ ...f, [key]: value }));

  async function resolve(id: string, cancel: boolean) {
    try {
      await api(`/api/admin/bookings/${id}/resolve`, { method: "PATCH", body: JSON.stringify({ cancel }) });
      toast.success("Issue resolved");
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <input placeholder="Customer name" value={filters.search} onChange={(e) => set("search", e.target.value)} className={input} />
        <input type="date" value={filters.date} onChange={(e) => set("date", e.target.value)} className={input} />
        <select value={filters.managerId} onChange={(e) => set("managerId", e.target.value)} className={input}>
          <option value="">All managers</option>
          {managers.data?.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
        </select>
        <select value={filters.status} onChange={(e) => set("status", e.target.value)} className={input}>
          <option value="">All statuses</option>
          {["pending", "confirmed", "preparation", "in_progress", "completed", "rejected", "cancelled"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={filters.paymentStatus} onChange={(e) => set("paymentStatus", e.target.value)} className={input}>
          <option value="">All payments</option>
          <option value="pending">pending</option>
          <option value="paid">paid</option>
        </select>
      </div>
      {error && <p>{error}</p>}
      {data?.length === 0 && <p>No bookings found.</p>}
      {data?.map((b) => (
        <article key={b._id} className="rounded-xl border border-border bg-card p-4">
          <h3 className="font-semibold">{b.packageSnapshot.name}: ৳{b.totalAmount}</h3>
          <p>{b.customer?.name} → {b.manager?.name} · {b.status} · payment {b.paymentStatus}</p>
          <details>
            <summary>Details</summary>
            <p>{new Date(b.eventDate).toLocaleDateString()} · {b.location} · {b.guestCount} guests</p>
            <p>{b.note}</p>
          </details>
          {b.reportedIssue && !b.reportedIssue.resolved && (
            <div className="mt-2 space-y-2">
              <p className="text-destructive">Reported: {b.reportedIssue.message}</p>
              <button onClick={() => resolve(b._id, false)} className="mr-2 rounded-lg px-3 py-1">Mark resolved</button>
              {b.status !== "completed" && <ConfirmButton label="Cancel booking" message="Cancel this booking?" onConfirm={() => resolve(b._id, true)} />}
            </div>
          )}
        </article>
      ))}
    </>
  );
}