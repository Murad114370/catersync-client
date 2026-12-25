import Link from "next/link";

export default function NotFound() {
  return (
    <main className="space-y-4 py-32 text-center">
      <h1 className="text-5xl font-bold text-primary">404</h1>
      <p>This page is not on our menu.</p>
      <Link href="/" className="underline">Back to Home</Link>
    </main>
  );
}