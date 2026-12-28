"use client";

import { Chart } from "@/features/dashboard/Chart";
import { useApi } from "@/hooks/useApi";

type Count = { _id: string; count: number };
type Stats = {
  total: { n: number }[];
  statuses: Count[];
  revenue: { amount: number; transactions: number }[];
  monthly: { _id: string; amount: number }[];
  popular: Count[];
  awaiting: { n: number }[];
  perManager: { name?: string; count: number }[];
  packages: number;
  users: Count[];
};

export default function AdminOverview() {
  const { data, error } = useApi<Stats>("/api/analytics");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;

  const users = (role: string) => data.users.find((u) => u._id === role)?.count ?? 0;
  const toChart = (list: Count[]) => list.map((i) => ({ _id: i._id, value: i.count }));
  const cards = [
    ["Customers", users("customer")],
    ["Managers", users("manager")],
    ["Packages", data.packages],
    ["Bookings", data.total[0]?.n ?? 0],
    ["Completed Events", data.statuses.find((s) => s._id === "completed")?.count ?? 0],
    ["Revenue Received", `৳${data.revenue[0]?.amount ?? 0}`],
    ["Successful Transactions", data.revenue[0]?.transactions ?? 0],
    ["Awaiting Payment", data.awaiting[0]?.n ?? 0],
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
      <div className="grid gap-4 xl:grid-cols-2">
        <Chart title="Monthly revenue (৳)" color="var(--chart-2)" data={data.monthly.map((m) => ({ _id: m._id, value: m.amount }))} />
        <Chart title="Booking status" data={toChart(data.statuses)} />
        <Chart title="Popular packages" data={toChart(data.popular)} />
        <Chart title="Bookings per manager" data={data.perManager.map((m) => ({ _id: m.name ?? "Unknown", value: m.count }))} />
      </div>
    </>
  );
}