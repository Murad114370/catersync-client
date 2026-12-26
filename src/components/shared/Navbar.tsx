"use client";

import { motion } from "motion/react";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { BrandLogo } from "@/components/shared/BrandLogo";

const links = [
    ["Home", "/"],
    ["Catering Services", "/packages"],
    ["About Us", "/about"],
    ["Contact", "/contact"],
];

export function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    async function logout() {
        setOpen(false);
        await authClient.signOut();
        window.location.assign("/login");
    }

    return (
        <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
                {/* 1. Realistic Brand Mark + Wordmark (Left) */}
                <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="justify-self-start"
                    aria-label="CaterSync Home"
                >
                    <BrandLogo />
                </Link>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden"
                    aria-label="Toggle menu"
                >
                    <Menu />
                </button>

                {/* 2. Center Navigation Links (Middle on Desktop) */}
                <div
                    className={`${open ? "flex" : "hidden"
                        } w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center md:justify-center md:gap-6 md:justify-self-center`}
                >
                    {links.map(([label, href]) => {
                        const active = pathname === href;
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                className={`relative whitespace-nowrap py-1 text-sm transition-colors ${active ? "font-semibold text-primary" : "text-foreground/80 hover:text-primary"
                                    }`}
                            >
                                {label}
                                {active && (
                                    <motion.span
                                        layoutId="nav-active-pill"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-primary"
                                    />
                                )}
                            </Link>
                        );
                    })}

                    {/* Mobile Auth Actions */}
                    <div className="flex flex-col gap-3 border-t pt-3 md:hidden">
                        {!isPending && !session && (
                            <>
                                <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
                                <Link
                                    href="/register"
                                    onClick={() => setOpen(false)}
                                    className="rounded-lg bg-primary px-4 py-2 text-center text-primary-foreground"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                        {session && (
                            <>
                                <Link href="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
                                <button onClick={logout} className="text-left">
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* 3. Auth / Profile Actions (Right on Desktop) */}
                <div className="hidden items-center justify-end gap-3 md:flex md:justify-self-end">
                    {!isPending && !session && (
                        <>
                            <Link href="/login" className="whitespace-nowrap text-sm hover:text-primary">
                                Login
                            </Link>
                            <Link
                                href="/register"
                                className="whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground transition hover:opacity-95"
                            >
                                Register
                            </Link>
                        </>
                    )}
                    {session && (
                        <details key={pathname} className="relative">
                            <summary className="cursor-pointer list-none">
                                {session.user.image ? (
                                    <img
                                        src={session.user.image}
                                        alt="Profile"
                                        className="size-9 rounded-full object-cover"
                                    />
                                ) : (
                                    <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
                                        {session.user.name[0]}
                                    </span>
                                )}
                            </summary>
                            <div className="absolute right-0 mt-2 flex w-40 flex-col gap-2 rounded-lg border bg-white p-3 shadow-lg">
                                <Link href="/dashboard">Dashboard</Link>
                                <button onClick={logout} className="text-left">
                                    Logout
                                </button>
                            </div>
                        </details>
                    )}
                </div>
            </nav>
        </header>
    );
}