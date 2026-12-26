"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

type Props = { links: string[][]; name: string; image?: string | null; children: React.ReactNode };

export function DashboardShell({ links, name, image, children }: Props) {
  const pathname = usePathname();
  const role = pathname.split("/")[2]; // "customer" অথবা "manager"

  async function logout() {
    await authClient.signOut();
    window.location.assign("/login");
  }

  return (
    <div className="min-h-screen md:grid md:grid-cols-[230px_1fr]">
      <aside className="bg-primary p-4 text-primary-foreground">
        <Link href="/" className="text-2xl font-bold">CaterSync</Link>
        <p className="mt-1 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase text-primary">
          {role}
        </p>

        <nav className="mt-4 flex gap-2 overflow-x-auto md:flex-col">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`whitespace-nowrap rounded-lg px-3 py-2 ${pathname === href ? "bg-white/20" : ""}`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center justify-end gap-3 border-b p-4">
          <h1 className="mr-auto text-lg font-semibold capitalize text-primary">
            {role} Dashboard
          </h1>
          {image && <img src={image} alt="Profile" className="size-9 rounded-full object-cover" />}
          <span>{name}</span>
          <button onClick={logout} className="rounded-lg border px-3 py-1">Logout</button>
        </header>
        <main className="space-y-6 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}