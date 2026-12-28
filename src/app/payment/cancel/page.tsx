import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-4 py-32 text-center">
      <div className="w-full rounded-2xl border border-accent/40 bg-card p-8 text-card-foreground shadow-xs">
        <h1 className="font-heading text-2xl font-semibold text-primary">
          Payment cancelled
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          No charges were made. You can retry payment from your bookings anytime.
        </p>
        <Link
          href="/dashboard/customer/bookings"
          className="mt-6 inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:bg-[#C99634]"
        >
          Back to My Bookings
        </Link>
      </div>
    </main>
  );
}