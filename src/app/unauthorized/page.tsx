import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="space-y-4 py-32 text-center">
      <h1 className="text-2xl font-semibold">Access denied</h1>
      <p>You do not have permission to view this page.</p>
      <Link href="/dashboard" className="block underline">
        Go to my dashboard
      </Link>
    </main>
  );
}