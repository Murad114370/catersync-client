"use client";

import { useParams } from "next/navigation";
import { PackageForm, type EditablePackage } from "@/features/packages/components/PackageForm";
import { useApi } from "@/hooks/useApi";

export default function AdminEditPackage() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useApi<EditablePackage>(`/api/packages/manage/${id}`);
  if (error) return <p>{error}</p>;
  return data ? <PackageForm initial={data} backTo="/dashboard/admin/packages" /> : <p>Loading...</p>;
}