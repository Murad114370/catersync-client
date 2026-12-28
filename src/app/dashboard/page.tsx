import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/guard";

async function DashboardRedirect(): Promise<never> {
  const user = await requireUser();
  redirect(`/dashboard/${user.role}`);
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8">
          <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />
        </div>
      }
    >
      <DashboardRedirect />
    </Suspense>
  );
}