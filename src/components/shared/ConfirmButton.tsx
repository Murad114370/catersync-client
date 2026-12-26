"use client";

import { useRef } from "react";

export function ConfirmButton({ label, message, onConfirm }: { label: string; message: string; onConfirm: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="rounded-lg border border-red-700 px-3 py-1 text-red-700">{label}</button>
      <dialog ref={ref} className="m-auto rounded-xl p-6 backdrop:bg-black/50">
        <p className="mb-4">{message}</p>
        <div className="flex gap-3">
          <button type="button" onClick={() => { ref.current?.close(); onConfirm(); }} className="rounded-lg bg-red-700 px-4 py-2 text-white">Yes</button>
          <button type="button" onClick={() => ref.current?.close()} className="rounded-lg border px-4 py-2">No</button>
        </div>
      </dialog>
    </>
  );
}