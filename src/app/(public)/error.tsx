"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <button onClick={reset} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Try again</button>
      <Link href="/" className="block underline">Back to Home</Link>
    </div>
  );
}