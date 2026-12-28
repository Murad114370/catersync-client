"use client";

import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import type { Booking } from "./types";

type Row = Booking & { customer: { name: string; email: string } };
const next: Record<string, string> = {
  confirmed: "preparation",
  preparation: "in_progress",
  in_progress: "completed",
};
const btn =
  "rounded-lg bg-accent px-3 py-1 text-sm font-medium text-accent-foreground transition hover:bg-[#C99634]";

export function ManagerBookings({ statuses }: { statuses: string[] }) {
  const { data, error, reload } = useApi<Row[]>("/api/bookings");
  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!data) return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;
  const rows = data.filter((b) => statuses.includes(b.status));
  if (!rows.length) return <p className="text-sm text-muted-foreground">Nothing to show.</p>;

  async function change(id: string, status: string) {
    try {
      await api(`/api/bookings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success("Status updated");
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return (
    <div className="space-y-4">
      {rows.map((b) => (
        <article
          key={b._id}
          className="space-y-2 rounded-xl border border-border bg-card p-4 text-card-foreground"
        >
          <h3 className="font-heading font-semibold text-primary">
            {b.packageSnapshot.name} ·{" "}
            <span className="capitalize">{b.status.replace("_", " ")}</span>
          </h3>
          <p className="text-sm text-muted-foreground">
            {b.customer.name} ({b.customer.email})
          </p>
          <p className="text-sm">
            {b.eventType} · {new Date(b.eventDate).toLocaleDateString()} · {b.location}
          </p>
          <p className="text-sm font-medium text-primary">
            {b.guestCount} guests × ৳{b.packageSnapshot.pricePerPerson} = ৳{b.totalAmount}
          </p>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium text-primary">Menu and notes</summary>
            <div className="mt-1.5 space-y-1 text-muted-foreground">
              {b.packageSnapshot.menuItems.map((m, i) => (
                <p key={i}>
                  {m.name}: {m.description}
                </p>
              ))}
              {b.note && <p>{b.note}</p>}
            </div>
          </details>
          <div className="flex flex-wrap gap-2 pt-1">
            {b.status === "pending" && (
              <>
                <button type="button" onClick={() => change(b._id, "confirmed")} className={btn}>
                  Accept
                </button>
                <ConfirmButton
                  label="Reject"
                  message="Reject this request?"
                  onConfirm={() => change(b._id, "rejected")}
                />
              </>
            )}
            {next[b.status] && (
              <button
                type="button"
                onClick={() => change(b._id, next[b.status])}
                className={btn}
              >
                Mark {next[b.status].replace("_", " ")}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}