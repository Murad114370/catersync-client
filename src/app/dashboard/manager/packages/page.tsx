"use client";

import Link from "next/link";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import type { EditablePackage } from "@/features/packages/components/PackageForm";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

export default function ManagerPackages() {
  const { data, error, reload } = useApi<EditablePackage[]>("/api/packages/mine?limit=24");
  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!data) return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;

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
    <div className="space-y-4">
      <div>
        <Link
          href="/dashboard/manager/packages/new"
          className="inline-flex rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition hover:bg-[#C99634]"
        >
          + Create Package
        </Link>
      </div>

      {data.length === 0 && (
        <p className="text-sm text-muted-foreground">No packages yet.</p>
      )}

      {data.map((p) => (
        <article
          key={p._id}
          className="space-y-2 rounded-xl border border-accent/40 bg-card p-4 text-card-foreground shadow-xs"
        >
          <h3 className="font-heading font-semibold text-primary">{p.name}</h3>
          <p className="text-sm text-muted-foreground">
            ৳{p.pricePerPerson} · Min {p.minGuests} ·{" "}
            <span className="font-medium text-primary">
              {p.isAvailable ? "Available" : "Unavailable"}
            </span>
          </p>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium text-primary">Menu</summary>
            <div className="mt-1.5 space-y-1 text-muted-foreground">
              {p.menuItems.map((m, i) => (
                <p key={i}>
                  {m.name} ({m.category})
                </p>
              ))}
            </div>
          </details>
          <div className="mt-2 flex items-center gap-3 pt-1">
            <Link
              href={`/dashboard/manager/packages/${p._id}`}
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-accent"
            >
              Edit
            </Link>
            <ConfirmButton
              label="Delete"
              message={`Delete ${p.name}?`}
              onConfirm={() => remove(p._id)}
            />
          </div>
        </article>
      ))}
    </div>
  );
}