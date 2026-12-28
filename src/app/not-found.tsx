import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-4 py-32 text-center">
      <div className="w-full rounded-2xl border border-accent/40 bg-card p-8 text-card-foreground shadow-xs">
        <p className="font-heading text-5xl font-bold text-primary">404</p>
        <h1 className="mt-2 font-heading text-xl font-semibold text-primary">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This page is not on our menu.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:bg-[#C99634]"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}