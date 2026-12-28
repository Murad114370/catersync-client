"use client";

import { useRef } from "react";

export function ConfirmButton({
  label,
  message,
  onConfirm,
}: {
  label: string;
  message: string;
  onConfirm: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="rounded-lg border border-red-700 bg-card px-3 py-1 text-sm font-medium text-red-700 transition hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A643]"
      >
        {label}
      </button>

      <dialog
        ref={ref}
        className="m-auto rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg backdrop:bg-black/50"
      >
        <p className="mb-4 text-sm text-foreground">{message}</p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              ref.current?.close();
              onConfirm();
            }}
            className="rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A643]"
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-primary transition hover:bg-accent/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A643]"
          >
            No
          </button>
        </div>
      </dialog>
    </>
  );
}