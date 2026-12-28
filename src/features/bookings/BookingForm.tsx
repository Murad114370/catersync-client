"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

const input = "w-full rounded-lg border border-input bg-white px-3 py-2 text-foreground";

export function BookingForm({ packageId }: { packageId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    try {
      await api("/api/bookings", {
        method: "POST",
        body: JSON.stringify({ ...values, packageId, guestCount: Number(values.guestCount) }),
      });
      toast.success("Booking request sent");
      router.push("/dashboard/customer/bookings");
    } catch (error) {
      toast.error((error as Error).message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3 px-4 py-10">
      <h1 className="font-heading text-2xl font-semibold text-primary">Book This Package</h1>
      <input name="eventType" required minLength={3} placeholder="Event type (e.g. Wedding)" className={input} />
      <input name="eventDate" type="date" required className={input} />
      <input name="location" required minLength={5} placeholder="Event location" className={input} />
      <input name="guestCount" type="number" required min={1} placeholder="Number of guests" className={input} />
      <textarea name="note" placeholder="Special requirements" className={input} />
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-accent py-2 font-medium text-accent-foreground transition hover:bg-[#C99634] disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Request"}
      </button>
    </form>
  );
}