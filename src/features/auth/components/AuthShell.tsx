import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

const menu = [
    ["Starter", "Chicken tikka"],
    ["Main course", "Mutton kacchi"],
    ["Dessert", "Shahi firni"],
    ["Drink", "Borhani"],
];

type Props = {
    title: string;
    subtitle: string;
    imageSrc: string;
    imageAlt: string;
    children: React.ReactNode;
};

export function AuthShell({
    title,
    subtitle,
    imageSrc,
    imageAlt,
    children,
}: Props) {
    return (
        <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-12">
            {/* Left Visual Panel (Desktop) */}
            <aside className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:col-span-6 lg:flex xl:col-span-7">
                <img
                    src={imageSrc}
                    alt={imageAlt}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-primary/80"
                />

                <div className="relative z-10 flex w-full flex-col justify-between p-10 xl:p-14">
                    <div className="flex items-center justify-between gap-4">
                        <Link
                            href="/"
                            aria-label="CaterSync Home"
                            className="inline-flex shrink-0 items-center rounded-2xl bg-white px-3 py-2 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A643]"
                        >
                            <BrandLogo variant="default" />
                        </Link>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-primary/80 px-3.5 py-1 text-xs font-medium text-[#F4DDA0]">
                            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                            Pay after completion
                        </span>
                    </div>

                    <div className="mx-auto w-full max-w-md rounded-2xl border border-accent/40 bg-primary/85 p-7">
                        <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-3">
                            <div>
                                <p className="text-xs uppercase tracking-widest text-accent">
                                    Signature Tasting
                                </p>
                                <h2 className="font-heading text-2xl font-semibold text-white">
                                    The feast menu
                                </h2>
                            </div>
                            <Sparkles className="h-5 w-5 text-accent" />
                        </div>

                        <dl className="grid grid-cols-2 gap-3.5">
                            {menu.map(([course, dish]) => (
                                <div
                                    key={course}
                                    className="rounded-xl border border-white/15 bg-white/5 p-3"
                                >
                                    <dt className="text-xs text-white/70">{course}</dt>
                                    <dd className="mt-0.5 font-heading text-base font-medium text-white">
                                        {dish}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="flex items-end justify-between gap-6 text-sm text-white/85">
                        <p className="max-w-md leading-relaxed">
                            Curated menus, fixed per-guest pricing, and live booking updates
                            in one platform.
                        </p>
                        <span className="shrink-0 text-xs font-medium text-accent">
                            CaterSync RBAC
                        </span>
                    </div>
                </div>
            </aside>

            {/* Right Form Panel */}
            <section className="flex items-center justify-center bg-background px-4 py-8 sm:px-8 lg:col-span-6 xl:col-span-5">
                <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xs sm:p-8">
                    <div className="mb-6 flex items-center justify-between lg:hidden">
                        <Link
                            href="/"
                            aria-label="CaterSync Home"
                            className="inline-flex shrink-0 items-center rounded-2xl bg-white px-3 py-2 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A643]"
                        >
                            <BrandLogo variant="default" />
                        </Link>
                        <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-primary">
                            Customer Access
                        </span>
                    </div>

                    <div className="mb-6">
                        <h1 className="font-heading text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                            {title}
                        </h1>
                        <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
                    </div>

                    {children}
                </div>
            </section>
        </main>
    );
}