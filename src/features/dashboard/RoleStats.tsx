"use client";

import { useApi } from "@/hooks/useApi";
import { Chart } from "./Chart";

type Stats = {
  total: { n: number }[];
  statuses: { _id: string; count: number }[];
  revenue: { amount: number; transactions: number }[];
  monthly: { _id: string; amount: number }[];
  awaiting: { n: number }[];
  packages: number;
};

export function RoleStats({ role }: { role: "customer" | "manager" }) {
  const { data, error } = useApi<Stats>("/api/analytics");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;

  const count = (...list: string[]) => data.statuses.filter((s) => list.includes(s._id)).reduce((sum, s) => sum + s.count, 0);
  const cards = [
    ...(role === "manager" ? [["Total Packages", data.packages]] : []),
    ["Total Bookings", data.total[0]?.n ?? 0],
    ["Pending", count("pending")],
    ["Confirmed", count("confirmed", "preparation", "in_progress")],
    ["Completed", count("completed")],
    [role === "manager" ? "Revenue Received" : "Total Paid", `৳${data.revenue[0]?.amount ?? 0}`],
    ...(role === "manager"
      ? [["Successful Transactions", data.revenue[0]?.transactions ?? 0], ["Awaiting Payment", data.awaiting[0]?.n ?? 0]]
      : []),
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      {role === "manager" && <Chart title="Monthly revenue (৳)" data={data.monthly.map((m) => ({ _id: m._id, value: m.amount }))} />}
    </>
  );
}