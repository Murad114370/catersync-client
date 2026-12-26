"use client";

import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import type { Booking } from "./types";

type Row = Booking & { customer: { name: string; email: string } };
const next: Record<string, string> = { confirmed: "preparation", preparation: "in_progress", in_progress: "completed" };
const btn = "rounded-lg bg-primary px-3 py-1 text-primary-foreground";

export function ManagerBookings({ statuses }: { statuses: string[] }) {
  const { data, error, reload } = useApi<Row[]>("/api/bookings");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  const rows = data.filter((b) => statuses.includes(b.status));
  if (!rows.length) return <p>Nothing to show.</p>;

  async function change(id: string, status: string) {
    try {
      await api(`/api/bookings/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      toast.success("Status updated");
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return rows.map((b) => (
    <article key={b._id} className="space-y-2 rounded-xl border bg-white p-4">
      <h3 className="font-semibold">{b.packageSnapshot.name} · <span className="capitalize">{b.status.replace("_", " ")}</span></h3>
      <p>{b.customer.name} ({b.customer.email})</p>
      <p>{b.eventType} · {new Date(b.eventDate).toLocaleDateString()} · {b.location}</p>
      <p>{b.guestCount} guests × ৳{b.packageSnapshot.pricePerPerson} = ৳{b.totalAmount}</p>
      <details>
        <summary>Menu and notes</summary>
        {b.packageSnapshot.menuItems.map((m, i) => <p key={i}>{m.name}: {m.description}</p>)}
        <p>{b.note}</p>
      </details>
      <div className="flex gap-2">
        {b.status === "pending" && (
          <>
            <button onClick={() => change(b._id, "confirmed")} className={btn}>Accept</button>
            <ConfirmButton label="Reject" message="Reject this request?" onConfirm={() => change(b._id, "rejected")} />
          </>
        )}
        {next[b.status] && <button onClick={() => change(b._id, next[b.status])} className={btn}>Mark {next[b.status].replace("_", " ")}</button>}
      </div>
    </article>
  ));
}