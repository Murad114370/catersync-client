"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

type Row = { _id: string; name: string; description: string; pricePerPerson: number; minGuests: number; isVisible: boolean; menuItems: { name: string; description: string }[] };

export default function AdminPackages() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const categories = useApi<{ _id: string; name: string }[]>("/api/categories");
  const query = new URLSearchParams({ limit: "24", page: String(page), ...(search && { search }), ...(category && { category }) });
  const { data, error, reload } = useApi<Row[]>(`/api/packages/all?${query}`);

  async function act(path: string, options: RequestInit) {
    try {
      await api(path, options);
      toast.success("Done");
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <input placeholder="Search by name" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="rounded-lg border border-input bg-card px-3 py-2" />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} className="rounded-lg border border-input bg-card px-3 py-2">
          <option value="">All categories</option>
          {categories.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>
      {error && <p>{error}</p>}
      {data?.length === 0 && <p>No packages found.</p>}
      {data?.map((p) => (
        <article key={p._id} className="space-y-2 rounded-xl border border-border bg-card p-4">
          <h3 className="font-semibold">{p.name} {!p.isVisible && "(Hidden)"}</h3>
          <p>৳{p.pricePerPerson} · Min {p.minGuests}</p>
          <details>
            <summary>Details and menu</summary>
            <p>{p.description}</p>
            {p.menuItems.map((m, i) => <p key={i}>{m.name}: {m.description}</p>)}
          </details>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={`/dashboard/admin/packages/${p._id}`} className="underline">Edit</Link>
            <button onClick={() => act(`/api/packages/${p._id}`, { method: "PATCH", body: JSON.stringify({ isVisible: !p.isVisible }) })} className="rounded-lg px-3 py-1">
              {p.isVisible ? "Hide" : "Show"}
            </button>
            <ConfirmButton label="Remove" message={`Remove ${p.name}?`} onConfirm={() => act(`/api/packages/${p._id}`, { method: "DELETE" })} />
          </div>
        </article>
      ))}
      <div className="flex gap-3">
        {page > 1 && <button onClick={() => setPage(page - 1)} className="rounded-lg px-3 py-1">Previous</button>}
        {data?.length === 24 && <button onClick={() => setPage(page + 1)} className="rounded-lg px-3 py-1">Next</button>}
      </div>
    </>
  );
}