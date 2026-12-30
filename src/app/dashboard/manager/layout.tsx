import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { Suspense } from "react";
import { DashboardShell } from "@/features/dashboard/DashboardShell";
import { requireUser } from "@/lib/guard";

const links = [
  ["Overview", "/dashboard/manager"],
  ["Packages", "/dashboard/manager/packages"],
  ["Requests", "/dashboard/manager/bookings"],
  ["Events", "/dashboard/manager/events"],
  ["Payments", "/dashboard/manager/payments"],
  ["Profile", "/dashboard/manager/profile"],
];

async function ManagerShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser("manager");
  return (
    <DashboardShell links={links} name={user.name} image={user.image}>
      {children}
    </DashboardShell>
  );
}

export default function ManagerLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background p-8">
          <div className="h-14 animate-pulse rounded-xl border border-accent/20 bg-primary/10" />
        </div>
      }
    >
      <ManagerShell>{children}</ManagerShell>
    </Suspense>
  );
}