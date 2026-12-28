"use client";

import { useParams } from "next/navigation";
import { useRef } from "react";
import { toast } from "sonner";
import type { Booking } from "@/features/bookings/types";
import { PayButton } from "@/features/payments/PayButton";
import { ReviewForm } from "@/features/reviews/ReviewForm";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

const steps = ["pending", "confirmed", "preparation", "in_progress", "completed"];

export default function BookingDetails() {
  const { id } = useParams<{ id: string }>();
  const { data: b, error, reload } = useApi<Booking>(`/api/bookings/${id}`);
  const dialog = useRef<HTMLDialogElement>(null);

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!b) {
    return <p className="animate-pulse text-sm text-muted-foreground">Loading...</p>;
  }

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
      <h1 className="font-heading text-2xl font-semibold text-primary">
        {b.packageSnapshot.name}
      </h1>

      {steps.includes(b.status) ? (
        <ol className="flex flex-wrap gap-2">
          {steps.map((s, i) => {
            const isCurrent = s === b.status;
            const isDone = i <= steps.indexOf(b.status);
            return (
              <li
                key={s}
                className={`rounded-full px-3 py-1 text-sm capitalize ${
                  isCurrent
                    ? "bg-accent font-medium text-accent-foreground"
                    : isDone
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground"
                }`}
              >
                {s.replace("_", " ")}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="font-heading font-semibold capitalize text-primary">{b.status}</p>
      )}

      <div className="space-y-1.5 rounded-xl border border-accent/40 bg-card p-4 text-sm text-card-foreground shadow-xs">
        <p>
          {b.eventType} · {new Date(b.eventDate).toLocaleDateString()}
        </p>
        <p className="text-muted-foreground">{b.location}</p>
        <p className="text-primary">
          {b.guestCount} guests × ৳{b.packageSnapshot.pricePerPerson} ={" "}
          <b className="font-semibold">৳{b.totalAmount}</b>
        </p>
        <p>
          Payment:{" "}
          <span className="font-medium text-primary">
            {b.status === "completed" && b.paymentStatus !== "paid"
              ? "Awaiting Payment"
              : b.paymentStatus}
          </span>
        </p>
        {b.note && <p className="text-muted-foreground">Note: {b.note}</p>}
      </div>

      <div className="space-y-1.5 rounded-xl border border-accent/40 bg-card p-4 text-sm text-card-foreground shadow-xs">
        <h2 className="font-heading font-semibold text-primary">Included Menu</h2>
        <div className="space-y-1 text-muted-foreground">
          {b.packageSnapshot.menuItems.map((m, i) => (
            <p key={i}>
              <span className="font-medium text-primary">{m.name}</span> ({m.category}):{" "}
              {m.description}
            </p>
          ))}
        </div>
      </div>

      {b.status === "pending" && (
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          className="rounded-lg border border-red-700 bg-transparent px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-700/10"
        >
          Cancel Booking
        </button>
      )}

      {b.status === "completed" && (
        <div className="space-y-4">
          {b.paymentStatus !== "paid" && <PayButton bookingId={id} />}
          <ReviewForm bookingId={id} />
        </div>
      )}

      <dialog
        ref={dialog}
        className="m-auto rounded-2xl border border-accent/40 bg-card p-6 text-card-foreground shadow-lg backdrop:bg-black/50"
      >
        <p className="mb-4 font-heading text-base font-medium text-primary">
          Cancel this booking request?
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={cancel}
            className="rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-800"
          >
            Yes, cancel
          </button>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-lg border border-border bg-transparent px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/5"
          >
            Keep it
          </button>
        </div>
      </dialog>
    </div>
  );
}