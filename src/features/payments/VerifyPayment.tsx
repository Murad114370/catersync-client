"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function VerifyPayment({ sessionId }: { sessionId: string }) {
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    let active = true;
    api<{ paid: boolean }>("/api/payments/verify", {
      method: "POST",
      body: JSON.stringify({ sessionId }),
    })
      .then((r) => {
        if (active) {
          setMessage(r.paid ? "Payment successful!" : "Payment not completed.");
        }
      })
      .catch((e) => {
        if (active) {
          setMessage((e as Error).message);
        }
      });
    return () => {
      active = false;
    };
  }, [sessionId]);

  return (
    <main className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-32 text-center">
      <div className="w-full rounded-2xl border border-accent/40 bg-card p-8 text-card-foreground shadow-xs">
        <h1 className="font-heading text-2xl font-semibold text-primary">{message}</h1>
        <Link
          href="/dashboard/customer/payments"
          className="mt-5 inline-flex rounded-lg bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition hover:bg-[#C99634]"
        >
          Payment history
        </Link>
      </div>
    </main>
  );
}