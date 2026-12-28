"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export const field = "w-full rounded-lg border border-input bg-card px-3 py-2";

export async function uploadImage(file: File) {
  const body = new FormData();
  body.set("image", file);
  const res = await fetch("/api/upload", { method: "POST", body });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.message ?? "Upload failed");
  return result.url as string;
}

export function PersonalProfile() {
  const { data, isPending } = authClient.useSession();
  const [busy, setBusy] = useState(false);
  if (isPending || !data) return <p className="animate-pulse">Loading...</p>;
  const user = data.user;

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const file = form.get("photo") as File;
    setBusy(true);
    try {
      const image = file.size ? await uploadImage(file) : undefined;
      const { error } = await authClient.updateUser({
        name: String(form.get("name")),
        phone: String(form.get("phone")),
        ...(image && { image }),
      });
      if (error) throw new Error(error.message);
      toast.success("Profile updated");
    } catch (error) {
      toast.error((error as Error).message);
    }
    setBusy(false);
  }

  async function changePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const { error } = await authClient.changePassword({
      currentPassword: String(form.get("current")),
      newPassword: String(form.get("next")),
      revokeOtherSessions: true,
    });
    if (error) return toast.error(error.message ?? "Could not change password");
    toast.success("Password changed");
    formElement.reset();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={save} className="space-y-3 rounded-xl border border-border bg-card p-5">
        <h2 className="text-xl font-semibold">Personal information</h2>
        {user.image && <img src={user.image} alt={user.name} className="size-20 rounded-full object-cover" />}
        <p className="text-sm text-muted-foreground">{user.email}</p>
        <input name="name" required minLength={2} defaultValue={user.name} placeholder="Name" className={field} />
        <input name="phone" type="tel" defaultValue={user.phone ?? ""} placeholder="Phone" className={field} />
        <input name="photo" type="file" accept="image/*" />
        <button disabled={busy} className="block rounded-lg px-4 py-2 font-medium disabled:opacity-60">{busy ? "Saving..." : "Save changes"}</button>
      </form>
      <form onSubmit={changePassword} className="space-y-3 self-start rounded-xl border border-border bg-card p-5">
        <h2 className="text-xl font-semibold">Change password</h2>
        <input name="current" type="password" required placeholder="Current password" className={field} />
        <input name="next" type="password" required minLength={8} placeholder="New password (8+)" className={field} />
        <button className="rounded-lg px-4 py-2 font-medium">Update password</button>
        <p className="text-sm text-muted-foreground">Google accounts do not have a password here.</p>
      </form>
    </div>
  );
}