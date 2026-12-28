"use client";

import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

type Tx = {
  _id: string;
  transactionId: string;
  packageName: string;
  customerName: string;
  amount: number;
  method: string;
  status: string;
  createdAt: string;
};

export function PaymentHistory() {
  const tx = useApi<Tx[]>("/api/payments");
  const bookings = useApi<Booking[]>("/api/bookings");
  if (tx.error) return <p className="text-sm text-destructive">{tx.error}</p>;
  if (!tx.data || !bookings.data) return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;

  const total = tx.data.filter((t) => t.status === "paid").reduce((s, t) => s + t.amount, 0);
  const due = bookings.data.filter((b) => b.status === "completed" && b.paymentStatus !== "paid");

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-accent/40 bg-primary p-4 text-primary-foreground">
        <p className="text-xs uppercase tracking-wider text-[#F4DDA0]">Total Paid</p>
        <p className="mt-1 font-heading text-2xl font-semibold text-white">৳{total}</p>
      </div>

      {due.length > 0 && (
        <section className="space-y-2 rounded-xl border border-accent/50 bg-accent/10 p-4">
          <h2 className="font-heading text-base font-semibold text-primary">Awaiting Payment</h2>
          <ul className="space-y-1 text-sm text-foreground">
            {due.map((b) => (
              <li key={b._id}>
                {b.packageSnapshot.name} ({new Date(b.eventDate).toLocaleDateString()}):{" "}
                <span className="font-semibold text-primary">৳{b.totalAmount}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="font-heading text-base font-semibold text-primary">Transactions</h2>
        {tx.data.length === 0 && (
          <p className="text-sm text-muted-foreground">No transactions yet.</p>
        )}
        {tx.data.map((t) => (
          <details key={t._id} className="rounded-xl border border-border bg-card p-3.5 text-card-foreground">
            <summary className="cursor-pointer font-medium text-primary">
              {t.packageName} · ৳{t.amount} ·{" "}
              <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-semibold capitalize text-primary">
                {t.status}
              </span>
            </summary>
            <div className="mt-2 space-y-1 border-t border-border pt-2 text-sm text-muted-foreground">
              <p>Customer: {t.customerName}</p>
              <p>ID: {t.transactionId}</p>
              <p>
                Method: {t.method} · {new Date(t.createdAt).toLocaleString()}
              </p>
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}