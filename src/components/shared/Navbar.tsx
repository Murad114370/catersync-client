"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { BrandLogo } from "@/components/shared/BrandLogo";

const links = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setProfileOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  async function logout() {
    setMobileOpen(false);
    setProfileOpen(false);
    await authClient.signOut();
    window.location.assign("/login");
  }

  const user = session?.user;
  const initials = user?.name?.trim()?.[0]?.toUpperCase() ?? "U";

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-[#FFFFFF] text-[#1B2E40] transition-shadow duration-200 ${
        scrolled ? "border-slate-200 shadow-sm" : "border-slate-200/80"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Left: Brand */}
        <Link
          href="/"
          className="shrink-0 justify-self-start rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2E40]/30"
          aria-label="CaterSync Home"
        >
          <BrandLogo variant="default" />
        </Link>

        {/* Center: Clean Navigation Links */}
        <div className="hidden items-center gap-7 md:flex md:justify-self-center">
          {links.map(({ label, href }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`relative whitespace-nowrap py-2 text-sm transition-colors ${
                  active
                    ? "font-semibold text-[#1B2E40]"
                    : "font-medium text-slate-600 hover:text-[#1B2E40]"
                }`}
              >
                {label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#D8A643]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Auth / Profile */}
        <div className="hidden shrink-0 items-center gap-3 md:flex md:justify-self-end">
          {isPending ? (
            <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-200" />
          ) : !user ? (
            <>
              <Link
                href="/login"
                className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-[#1B2E40]"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="whitespace-nowrap rounded-lg bg-[#D8A643] px-4 py-2 text-sm font-semibold text-[#1B2E40] transition hover:bg-[#C99634]"
              >
                Book Now
              </Link>
            </>
          ) : (
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 text-sm text-[#1B2E40] transition hover:border-[#D8A643] hover:bg-slate-50"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="size-7.5 rounded-full object-cover ring-1 ring-slate-200"
                  />
                ) : (
                  <span className="grid size-7.5 place-items-center rounded-full bg-[#1B2E40] text-xs font-semibold text-[#F4DDA0]">
                    {initials}
                  </span>
                )}
                <span className="max-w-[100px] truncate font-medium">
                  {user.name.split(" ")[0]}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-slate-500 transition-transform duration-200 ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    role="menu"
                    className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-1.5 text-[#1B2E40] shadow-lg"
                  >
                    <div className="border-b border-slate-100 px-3 py-2">
                      <p className="truncate text-sm font-semibold text-[#1B2E40]">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>

                    <Link
                      href="/dashboard"
                      role="menuitem"
                      className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-[#D8A643]/15 hover:text-[#1B2E40]"
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>

                    <button
                      type="button"
                      onClick={logout}
                      role="menuitem"
                      className="mt-0.5 flex w-full items-center gap-2.5 rounded-lg bg-transparent px-3 py-2 text-left text-sm text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-lg border border-slate-200 bg-white text-[#1B2E40] hover:bg-slate-50 md:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {links.map(({ label, href }) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`rounded-lg px-3 py-2.5 text-sm ${
                      active
                        ? "bg-[#D8A643]/15 font-semibold text-[#1B2E40]"
                        : "font-medium text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}

              <div className="mt-3 border-t border-slate-100 pt-3">
                {!isPending && !user && (
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href="/login"
                      className="rounded-lg border border-slate-200 px-4 py-2.5 text-center text-sm font-medium text-[#1B2E40]"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/register"
                      className="rounded-lg bg-[#D8A643] px-4 py-2.5 text-center text-sm font-semibold text-[#1B2E40] transition hover:bg-[#C99634]"
                    >
                      Book Now
                    </Link>
                  </div>
                )}

                {user && (
                  <div className="flex flex-col gap-1.5">
                    <div className="mb-1 flex items-center gap-3 rounded-lg bg-slate-50 p-2.5">
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name}
                          className="size-9 rounded-full object-cover"
                        />
                      ) : (
                        <span className="grid size-9 place-items-center rounded-full bg-[#1B2E40] text-xs font-semibold text-[#F4DDA0]">
                          {initials}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#1B2E40]">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#1B2E40] hover:bg-[#D8A643]/15"
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="flex items-center gap-2 rounded-lg bg-transparent px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}