import Link from "next/link";
import { Reveal } from "@/components/shared/Reveal";
import { PackageCard } from "@/features/packages/components/PackageCard";
import { HeroEventTicker } from "@/components/shared/HeroEventTicker";
import type { Category, Package } from "@/features/packages/types";
import { Button } from "@/components/ui/button";

// export const dynamic = "force-dynamic";

async function getData<T>(path: string): Promise<T[] | null> {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/${path}`, { cache: "no-store" });
        return res.ok ? (await res.json()).data : null;
    } catch {
        return null;
    }
}

const steps = ["Explore catering packages", "Submit your event details", "Get your booking confirmed", "Enjoy your event"];
const reasons = ["Verified Catering Partners", "Flexible Packages", "Transparent Pricing", "Easy Booking Management", "Secure Online Payments"];
const section = "mx-auto max-w-6xl px-4 py-14";
const title = "mb-6 text-3xl font-semibold text-primary";

export default async function HomePage() {
    const [packages, categories] = await Promise.all([
        getData<Package>("packages?limit=6"),
        getData<Category>("categories"),
    ]);

    const reviews = await getData<{ _id: string; name: string; rating: number; comment: string }>("reviews");

    return (
        <>
            <section className="relative overflow-hidden border-b bg-background">
                {/* Full-width subtle background image */}
                <img
                    src="/images/hero-bg.jpg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-15"
                />

                {/* Soft tint so text & right card stay crisp */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"
                />

                {/* Original 2-column layout */}
                <div className={`${section} relative grid items-center gap-8 md:grid-cols-2`}>
                    <div className="space-y-5">
                        <h1 className="text-4xl font-bold text-primary md:text-5xl">
                            Great events start with great food
                        </h1>
                        <p>
                            Compare catering packages, book for your event and track everything in one place.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/packages"
                                className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 font-medium text-accent-foreground transition hover:bg-[#C99634]"
                            >
                                Explore Catering Services
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center rounded-lg border border-primary px-5 py-3 font-medium text-primary transition hover:bg-primary/5"
                            >
                                Become a Catering Partner
                            </Link>
                        </div>
                    </div>

                    <figure className="group relative overflow-hidden rounded-2xl border bg-neutral-950 shadow-sm">
                        <img
                            src="/images/hero-banner.webp"
                            alt="Curated catering platter and event dining spread"
                            className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3">
                            <HeroEventTicker />
                        </div>
                    </figure>
                </div>
            </section>
            <section className={section}>
                <h2 className={title}>Featured Packages</h2>
                {!packages ? (
                    <p>Could not load packages. Please try again.</p>
                ) : packages.length === 0 ? (
                    <p>No packages available yet.</p>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {packages.map((item) => <PackageCard key={item._id} item={item} />)}
                    </div>
                )}
                <Link href="/packages" className="mt-6 inline-block underline">View all packages</Link>
            </section>

            <section className={section}>
                <Reveal>
                    <h2 className={title}>How CaterSync Works</h2>
                    <ol className="grid gap-4 md:grid-cols-4">
                        {steps.map((step, i) => (
                            <li key={step} className="rounded-xl border bg-white p-5">
                                <span className="text-3xl font-bold text-primary">{i + 1}</span>
                                <p>{step}</p>
                            </li>
                        ))}
                    </ol>
                </Reveal>
            </section>

            <section className={section}>
                <h2 className={title}>Popular Categories</h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                    {categories?.map((c) => (
                        <Link key={c._id} href={`/packages?category=${c._id}`} className="overflow-hidden rounded-xl border bg-white hover:shadow-lg">
                            <img src={c.image} alt={c.name} className="aspect-square w-full object-cover" />
                            <p className="p-3 font-semibold">{c.name}</p>
                        </Link>
                    ))}
                </div>
            </section>

            <section className={section}>
                <Reveal>
                    <h2 className={title}>Why Choose CaterSync?</h2>
                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {reasons.map((r) => <li key={r} className="rounded-xl border bg-white p-5 font-semibold">{r}</li>)}
                    </ul>
                </Reveal>
            </section>


            {reviews && reviews.length > 0 && (
                <section className={section}>
                    <h2 className={title}>What Customers Say</h2>
                    <div className="grid gap-4 md:grid-cols-3">
                        {reviews.map((r) => (
                            <blockquote key={r._id} className="rounded-xl border bg-white p-5">
                                <p>{"★".repeat(r.rating)}</p>
                                <p>{r.comment}</p>
                                <footer className="font-semibold">{r.name}</footer>
                            </blockquote>
                        ))}
                    </div>
                </section>
            )}

            <section className={`${section} text-center`}>
                <h2 className={title}>Run a catering business?</h2>
                <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 font-medium text-accent-foreground transition hover:bg-[#C99634]"
                >
                    Join as a Partner
                </Link>
            </section>
        </>
    );
}