"use client";

import { useParams } from "next/navigation";
import { PackageForm, type EditablePackage } from "@/features/packages/components/PackageForm";
import { useApi } from "@/hooks/useApi";

export default function EditPackagePage() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useApi<EditablePackage>(`/api/packages/manage/${id}`);
  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!data) return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;
  return <PackageForm initial={data} />;
}