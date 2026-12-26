"use client";

import type { Booking } from "@/features/bookings/types";
import { useApi } from "@/hooks/useApi";

type Tx = { _id: string; transactionId: string; packageName: string; customerName: string; amount: number; method: string; status: string; createdAt: string };

export function PaymentHistory() {
  const tx = useApi<Tx[]>("/api/payments");
  const bookings = useApi<Booking[]>("/api/bookings");
  if (tx.error) return <p>{tx.error}</p>;
  if (!tx.data || !bookings.data) return <p className="animate-pulse">Loading...</p>;

  const total = tx.data.filter((t) => t.status === "paid").reduce((s, t) => s + t.amount, 0);
  const due = bookings.data.filter((b) => b.status === "completed" && b.paymentStatus !== "paid");

  return (
    <>
      <p className="text-xl font-semibold">Total paid: ৳{total}</p>
      {due.length > 0 && (
        <>
          <h2 className="font-semibold">Awaiting Payment</h2>
          {due.map((b) => (
            <p key={b._id}>
              {b.packageSnapshot.name} ({new Date(b.eventDate).toLocaleDateString()}): ৳{b.totalAmount}
            </p>
          ))}
        </>
      )}
      <h2 className="font-semibold">Transactions</h2>
      {tx.data.length === 0 && <p>No transactions yet.</p>}
      {tx.data.map((t) => (
        <details key={t._id} className="rounded-xl border bg-white p-3">
          <summary>{t.packageName} · ৳{t.amount} · <span className="capitalize">{t.status}</span></summary>
          <p>Customer: {t.customerName}</p>
          <p>ID: {t.transactionId}</p>
          <p>Method: {t.method} · {new Date(t.createdAt).toLocaleString()}</p>
        </details>
      ))}
    </>
  );
}