import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { Suspense } from "react";
import { DashboardShell } from "@/features/dashboard/DashboardShell";
import { requireUser } from "@/lib/guard";
import { Assistant } from "@/features/chat/Assistant";

const links = [
  ["Overview", "/dashboard/customer"],
  ["Explore Packages", "/dashboard/customer/packages"],
  ["My Bookings", "/dashboard/customer/bookings"],
  ["Payments", "/dashboard/customer/payments"],
  ["Profile", "/dashboard/customer/profile"],
];

async function CustomerShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser("customer");
  return (
    <DashboardShell links={links} name={user.name} image={user.image}>
      {children}
      <Assistant/>
    </DashboardShell>
  );
}

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background p-8">
          <div className="h-14 animate-pulse rounded-xl border border-accent/20 bg-primary/10" />
        </div>
      }
    >
      <CustomerShell>{children}</CustomerShell>
    </Suspense>
  );
}