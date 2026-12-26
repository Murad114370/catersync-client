import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="space-y-4 py-32 text-center">
      <h1 className="text-2xl font-semibold">Payment cancelled</h1>
      <Link href="/dashboard/customer/bookings" className="underline">Back to My Bookings</Link>
    </main>
  );
}