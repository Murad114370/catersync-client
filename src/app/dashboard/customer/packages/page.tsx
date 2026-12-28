"use client";

import { PackageCard } from "@/features/packages/components/PackageCard";
import type { Package } from "@/features/packages/types";
import { useApi } from "@/hooks/useApi";

export default function ExplorePackages() {
  const { data, error } = useApi<Package[]>("/api/packages?limit=24");

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!data) {
    return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;
  }
  if (!data.length) {
    return (
      <div className="rounded-xl border border-accent/40 bg-card p-6 text-center text-sm text-muted-foreground shadow-xs">
        No packages available.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {data.map((item) => (
        <PackageCard key={item._id} item={item} />
      ))}
    </div>
  );
}