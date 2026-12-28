"use client";

import { useParams } from "next/navigation";
import { useApi } from "@/hooks/useApi";

type Details = {
  user: { name: string; email: string; phone?: string; role?: string };
  business: { businessName: string; address: string; contact: string } | null;
  packages: { _id: string; name: string; pricePerPerson: number }[];
  bookings: { _id: string; status: string; totalAmount: number; packageSnapshot: { name: string } }[];
};

export default function UserDetails() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useApi<Details>(`/api/admin/users/${id}`);
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;

  return (
    <>
      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="text-xl font-semibold">{data.user.name}</h2>
        <p>{data.user.email} · {data.user.phone ?? "No phone"} · {data.user.role}</p>
        {data.business && <p>{data.business.businessName}, {data.business.address}, {data.business.contact}</p>}
      </section>
      {data.packages.length > 0 && (
        <section>
          <h2 className="font-semibold">Packages</h2>
          {data.packages.map((p) => <p key={p._id}>{p.name}: ৳{p.pricePerPerson}</p>)}
        </section>
      )}
      <section>
        <h2 className="font-semibold">Bookings</h2>
        {data.bookings.length === 0 && <p>No bookings.</p>}
        {data.bookings.map((b) => <p key={b._id}>{b.packageSnapshot.name}: ৳{b.totalAmount} ({b.status})</p>)}
      </section>
    </>
  );
}