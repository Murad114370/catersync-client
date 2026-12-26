"use client";

import Link from "next/link";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import type { EditablePackage } from "@/features/packages/components/PackageForm";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

export default function ManagerPackages() {
  const { data, error, reload } = useApi<EditablePackage[]>("/api/packages/mine?limit=24");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;

  async function remove(id: string) {
    try {
      await api(`/api/packages/${id}`, { method: "DELETE" });
      toast.success("Package deleted");
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return (
    <>
      <Link href="/dashboard/manager/packages/new" className="inline-block rounded-lg bg-primary px-4 py-2 text-primary-foreground">+ Create Package</Link>
      {data.length === 0 && <p>No packages yet.</p>}
      {data.map((p) => (
        <article key={p._id} className="rounded-xl border bg-white p-4">
          <h3 className="font-semibold">{p.name}</h3>
          <p>৳{p.pricePerPerson} · Min {p.minGuests} · {p.isAvailable ? "Available" : "Unavailable"}</p>
          <details>
            <summary>Menu</summary>
            {p.menuItems.map((m, i) => <p key={i}>{m.name} ({m.category})</p>)}
          </details>
          <div className="mt-2 flex items-center gap-3">
            <Link href={`/dashboard/manager/packages/${p._id}`} className="underline">Edit</Link>
            <ConfirmButton label="Delete" message={`Delete ${p.name}?`} onConfirm={() => remove(p._id)} />
          </div>
        </article>
      ))}
    </>
  );
}