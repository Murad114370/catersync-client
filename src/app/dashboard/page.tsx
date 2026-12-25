import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/guard";

async function DashboardRedirect(): Promise<never> {
  const user = await requireUser();
  redirect(`/dashboard/${user.role}`);
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-8 animate-pulse">Loading dashboard...</div>}>
      <DashboardRedirect />
    </Suspense>
  );
}