"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function VerifyPayment({ sessionId }: { sessionId: string }) {
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    api<{ paid: boolean }>("/api/payments/verify", { method: "POST", body: JSON.stringify({ sessionId }) })
      .then((r) => setMessage(r.paid ? "Payment successful!" : "Payment not completed."))
      .catch((e) => setMessage(e.message));
  }, [sessionId]);

  return (
    <main className="space-y-4 py-32 text-center">
      <h1 className="text-2xl font-semibold text-primary">{message}</h1>
      <Link href="/dashboard/customer/payments" className="underline">Payment history</Link>
    </main>
  );
}