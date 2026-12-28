"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { field, uploadImage } from "./PersonalProfile";

type Business = { businessName: string; description: string; contact: string; address: string; image: string };

export function BusinessProfile() {
  const { data, error, reload } = useApi<Business | null>("/api/profile/business");
  const [busy, setBusy] = useState(false);
  if (error) return <p>{error}</p>;
  if (data === undefined) return <p className="animate-pulse">Loading...</p>;

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const file = form.get("photo") as File;
    setBusy(true);
    try {
      const image = file.size ? await uploadImage(file) : (data?.image ?? "");
      const { photo, ...values } = Object.fromEntries(form);
      await api("/api/profile/business", { method: "PUT", body: JSON.stringify({ ...values, image }) });
      toast.success("Business profile saved");
      reload();
    } catch (error) {
      toast.error((error as Error).message);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={save} className="max-w-xl space-y-3 rounded-xl border border-border bg-card p-5">
      <h2 className="text-xl font-semibold">Business information</h2>
      {data?.image && <img src={data.image} alt={data.businessName} className="aspect-video w-full rounded-lg object-cover" />}
      <input name="businessName" required minLength={2} defaultValue={data?.businessName} placeholder="Business name" className={field} />
      <textarea name="description" defaultValue={data?.description} placeholder="Description" className={field} />
      <input name="contact" required minLength={6} defaultValue={data?.contact} placeholder="Contact number" className={field} />
      <input name="address" required minLength={5} defaultValue={data?.address} placeholder="Address" className={field} />
      <input name="photo" type="file" accept="image/*" />
      <button disabled={busy} className="block rounded-lg px-4 py-2 font-medium disabled:opacity-60">{busy ? "Saving..." : "Save business"}</button>
    </form>
  );
}