"use client";

import { useState } from "react";
import { useApi } from "@/hooks/useApi";

type Tx = { _id: string; transactionId: string; customerName?: string; managerName?: string; amount: number; method: string; status: string; createdAt: string };
type Due = { _id: string; totalAmount: number; packageSnapshot: { name: string }; customer?: { name: string } };

export default function AdminTransactions() {
  const [status, setStatus] = useState("");
  const { data, error } = useApi<Tx[]>("/api/payments");
  const due = useApi<Due[]>("/api/admin/bookings?status=completed&paymentStatus=pending");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  const revenue = data.filter((t) => t.status === "paid").reduce((s, t) => s + t.amount, 0);

  return (
    <>
      <p className="text-xl font-semibold">Platform revenue: ৳{revenue}</p>
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-input bg-card px-3 py-2">
        <option value="">All</option>
        {["paid", "pending", "failed", "refunded"].map((s) => <option key={s}>{s}</option>)}
      </select>
      {data.filter((t) => !status || t.status === status).map((t) => (
        <details key={t._id} className="rounded-xl border border-border bg-card p-3">
          <summary>{t.customerName} · ৳{t.amount} · {t.status}</summary>
          <p>Manager: {t.managerName} · Method: {t.method}</p>
          <p>{t.transactionId} · {new Date(t.createdAt).toLocaleString()}</p>
        </details>
      ))}
      <h2 className="font-semibold">Completed, awaiting payment</h2>
      {due.data?.length === 0 && <p>None</p>}
      {due.data?.map((b) => <p key={b._id}>{b.customer?.name}: {b.packageSnapshot.name}, ৳{b.totalAmount}</p>)}
    </>
  );
}