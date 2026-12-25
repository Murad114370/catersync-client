"use client";

import { PackageCard } from "@/features/packages/components/PackageCard";
import type { Package } from "@/features/packages/types";
import { useApi } from "@/hooks/useApi";

export default function ExplorePackages() {
  const { data, error } = useApi<Package[]>("/api/packages?limit=24");
  if (error) return <p>{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  if (!data.length) return <p>No packages available.</p>;

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {data.map((item) => <PackageCard key={item._id} item={item} />)}
    </div>
  );
}