"use client";

import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export function PayButton({ bookingId }: { bookingId: string }) {
  const [loading, setLoading] = useState(false);

  async function pay() {
    setLoading(true);
    try {
      const { url } = await api<{ url: string }>("/api/payments/checkout", {
        method: "POST",
        body: JSON.stringify({ bookingId }),
      });
      window.location.assign(url);
    } catch (e) {
      toast.error((e as Error).message);
      setLoading(false);
    }
  }

  return (
    <button onClick={pay} disabled={loading} className="rounded-lg bg-primary px-5 py-2 text-primary-foreground disabled:opacity-60">
      {loading ? "Redirecting..." : "Pay Now"}
    </button>
  );
}