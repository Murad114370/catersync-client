"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

// Temporary test page. Replaced by role dashboards in Phase 5.
export default function DashboardTestPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [result, setResult] = useState("");

  if (isPending) return <p className="p-6">Loading...</p>;
  if (!session) return <p className="p-6">Please <a href="/login" className="underline">login</a>.</p>;

  async function testApi() {
    try {
      setResult(JSON.stringify(await api("/api/me")));
    } catch (error) {
      setResult((error as Error).message);
    }
  }

  async function logout() {
    await authClient.signOut();
    router.push("/login");
  }

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Hello, {session.user.name}</h1>
      <p>Role: {session.user.role}</p>
      <div className="flex gap-3">
        <button onClick={testApi} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">Test API</button>
        <button onClick={logout} className="rounded-lg border px-4 py-2">Logout</button>
      </div>
      <pre className="overflow-x-auto text-sm">{result}</pre>
    </main>
  );
}