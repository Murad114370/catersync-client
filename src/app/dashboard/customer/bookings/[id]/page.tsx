"use client";

import { useParams } from "next/navigation";
import { useRef } from "react";
import { toast } from "sonner";
import type { Booking } from "@/features/bookings/types";
import { PayButton } from "@/features/payments/PayButton"; // <-- ১. এখানে import করুন
import { ReviewForm } from "@/features/reviews/ReviewForm"; // <-- ১. এখানে import করুন
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

const steps = ["pending", "confirmed", "preparation", "in_progress", "completed"];

export default function BookingDetails() {
  const { id } = useParams<{ id: string }>();
  const { data: b, error, reload } = useApi<Booking>(`/api/bookings/${id}`);
  const dialog = useRef<HTMLDialogElement>(null);
  if (error) return <p>{error}</p>;
  if (!b) return <p className="animate-pulse">Loading...</p>;

  async function cancel() {
    dialog.current?.close();
    try {
      await api(`/api/bookings/${id}/cancel`, { method: "PATCH" });
      toast.success("Booking cancelled");
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-2xl font-semibold">{b.packageSnapshot.name}</h1>
      {steps.includes(b.status) ? (
        <ol className="flex flex-wrap gap-2">
          {steps.map((s, i) => (
            <li key={s} className={`rounded-full px-3 py-1 text-sm capitalize ${i <= steps.indexOf(b.status) ? "bg-primary text-primary-foreground" : "border"}`}>
              {s.replace("_", " ")}
            </li>
          ))}
        </ol>
      ) : (
        <p className="font-semibold capitalize text-primary">{b.status}</p>
      )}
      <div className="rounded-xl border bg-white p-4">
        <p>{b.eventType} · {new Date(b.eventDate).toLocaleDateString()}</p>
        <p>{b.location}</p>
        <p>{b.guestCount} guests × ৳{b.packageSnapshot.pricePerPerson} = <b>৳{b.totalAmount}</b></p>
        <p>Payment: {b.status === "completed" && b.paymentStatus !== "paid" ? "Awaiting Payment" : b.paymentStatus}</p>
        {b.note && <p>Note: {b.note}</p>}
      </div>
      <div>
        <h2 className="font-semibold">Included Menu</h2>
        {b.packageSnapshot.menuItems.map((m, i) => <p key={i}>{m.name} ({m.category}): {m.description}</p>)}
      </div>
      {b.status === "pending" && (
        <button onClick={() => dialog.current?.showModal()} className="rounded-lg border border-red-700 px-4 py-2 text-red-700">
          Cancel Booking
        </button>
      )}

      {/* ২. ঠিক এখানে (<dialog> এর উপরে) বসান */}
      {b.status === "completed" && (
        <>
          {b.paymentStatus !== "paid" && <PayButton bookingId={id} />}
          <ReviewForm bookingId={id} />
        </>
      )}

      <dialog ref={dialog} className="m-auto rounded-xl p-6 backdrop:bg-black/50">
        <p className="mb-4">Cancel this booking request?</p>
        <div className="flex gap-3">
          <button onClick={cancel} className="rounded-lg bg-red-700 px-4 py-2 text-white">Yes, cancel</button>
          <button onClick={() => dialog.current?.close()} className="rounded-lg border px-4 py-2">Keep it</button>
        </div>
      </dialog>
    </div>
  );
}