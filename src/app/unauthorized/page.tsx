import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="space-y-4 py-32 text-center">
      <h1 className="text-3xl font-bold text-primary">Access denied</h1>
      <p>You do not have permission to view this page.</p>
      <Link href="/" className="underline">Back to Home</Link>
    </main>
  );
}