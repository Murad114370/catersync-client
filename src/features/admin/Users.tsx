"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

type User = { _id: string; name: string; email: string; isActive?: boolean };
const input = "rounded-lg border border-input bg-card px-3 py-2";

export function Users({ role }: { role: "manager" | "customer" }) {
  const [search, setSearch] = useState("");
  const { data, error, reload } = useApi<User[]>(`/api/admin/users?role=${role}&search=${encodeURIComponent(search)}`);

  async function update(id: string, changes: { role?: string; isActive?: boolean }) {
    try {
      await api(`/api/admin/users/${id}`, { method: "PATCH", body: JSON.stringify(changes) });
      toast.success("User updated");
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  async function addManager(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).toLowerCase();
    try {
      const found = await api<{ data: User[] }>(`/api/admin/users?role=customer&search=${encodeURIComponent(email)}`);
      const user = found.data.find((u) => u.email === email);
      if (!user) return toast.error("No customer with this email. Ask them to register first.");
      await update(user._id, { role: "manager" });
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <>
      {role === "manager" && (
        <form onSubmit={addManager} className="flex flex-wrap gap-2">
          <input name="email" type="email" required placeholder="Registered user's email" className={input} />
          <button className="rounded-lg px-4 py-2 font-medium">Add manager</button>
        </form>
      )}
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email" className={`${input} w-full max-w-sm`} />
      {error && <p>{error}</p>}
      {!data && !error && <p className="animate-pulse">Loading...</p>}
      {data?.length === 0 && <p>No users found.</p>}
      {data?.map((u) => (
        <article key={u._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
          <div>
            <p className="font-semibold">{u.name}</p>
            <p className="text-sm text-muted-foreground">{u.email} · {u.isActive === false ? "Inactive" : "Active"}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/dashboard/admin/users/${u._id}`} className="underline">View</Link>
            {role === "customer" ? (
              <>
                <ConfirmButton label="Make manager" message={`Make ${u.name} a manager?`} onConfirm={() => update(u._id, { role: "manager" })} />
                <ConfirmButton label="Make admin" message={`Give ${u.name} full admin access?`} onConfirm={() => update(u._id, { role: "admin" })} />
              </>
            ) : (
              <ConfirmButton
                label={u.isActive === false ? "Activate" : "Deactivate"}
                message={`Change ${u.name}'s account status?`}
                onConfirm={() => update(u._id, { isActive: u.isActive === false })}
              />
            )}
          </div>
        </article>
      ))}
    </>
  );
}