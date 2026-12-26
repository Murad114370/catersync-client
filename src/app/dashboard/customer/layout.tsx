import { Suspense } from "react";
import { DashboardShell } from "@/features/dashboard/DashboardShell";
import { requireUser } from "@/lib/guard";

const links = [
  ["Overview", "/dashboard/customer"],
  ["Explore Packages", "/dashboard/customer/packages"],
  ["My Bookings", "/dashboard/customer/bookings"],
  ["Payments", "/dashboard/customer/payments"],
];

async function CustomerShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser("customer");
  return (
    <DashboardShell links={links} name={user.name} image={user.image}>
      {children}
    </DashboardShell>
  );
}

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen animate-pulse bg-background p-8" />}>
      <CustomerShell>{children}</CustomerShell>
    </Suspense>
  );
}