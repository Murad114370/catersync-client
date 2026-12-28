"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/shared/BrandLogo";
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
        <Link
          href="/"
          aria-label="CaterSync Home"
          className="inline-flex rounded-2xl bg-white px-3 py-2 shadow-xs"
        >
          <BrandLogo variant="default" />
        </Link>
        <p className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase text-primary">
          {role}
        </p>

        <nav className="mt-4 flex gap-2 overflow-x-auto md:flex-col">
          {links.map(([label, href]) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? "bg-accent font-semibold text-accent-foreground"
                    : "text-primary-foreground/85 hover:bg-white/10"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center justify-end gap-3 border-b p-4">
          <h1 className="mr-auto text-lg font-semibold capitalize text-primary">
            {role} Dashboard
          </h1>
          {image && <img src={image} alt="Profile" className="size-9 rounded-full object-cover" />}
          <span>{name}</span>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-border bg-transparent px-3 py-1 text-sm font-medium text-primary transition hover:bg-accent/15"
          >
            Logout
          </button>
        </header>
        <main className="space-y-6 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}