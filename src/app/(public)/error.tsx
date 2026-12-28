"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <div className="w-full rounded-2xl border border-accent/40 bg-card p-8 text-card-foreground shadow-xs">
        <h1 className="font-heading text-2xl font-semibold text-primary">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected error occurred. You can try again or return home.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:bg-[#C99634]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="text-sm font-medium text-primary underline underline-offset-4 hover:text-accent"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}