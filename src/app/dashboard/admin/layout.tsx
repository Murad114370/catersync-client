import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { Suspense } from "react";
import { DashboardShell } from "@/features/dashboard/DashboardShell";
import { requireUser } from "@/lib/guard";

export const instant = false;

const links: [string, string][] = [
  ["Overview", "/dashboard/admin"],
  ["Managers", "/dashboard/admin/managers"],
  ["Customers", "/dashboard/admin/customers"],
  ["Packages", "/dashboard/admin/packages"],
  ["Categories", "/dashboard/admin/categories"],
  ["Bookings", "/dashboard/admin/bookings"],
  ["Transactions", "/dashboard/admin/transactions"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("admin");

  return (
    <DashboardShell links={links} name={user.name} image={user.image}>
      <Suspense fallback={<div className="p-6 text-sm text-[#1B2E40]">Loading section...</div>}>
        {children}
      </Suspense>
    </DashboardShell>
  );
}