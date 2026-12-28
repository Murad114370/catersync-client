"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ConfirmButton } from "@/components/shared/ConfirmButton";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";

type Category = { _id: string; name: string; description: string; image: string };
const input = "w-full rounded-lg border border-input bg-card px-3 py-2";

export default function CategoriesPage() {
  const { data, error, reload } = useApi<Category[]>("/api/categories");
  const [editing, setEditing] = useState<Category | null>(null);
  const [formKey, setFormKey] = useState(0);

  function reset(category: Category | null) {
    setEditing(category);
    setFormKey((k) => k + 1);
  }

  async function run(path: string, options: RequestInit) {
    try {
      await api(path, options);
      toast.success("Done");
      reset(null);
      reload();
    } catch (e) {
      toast.error((e as Error).message);
    }
  }

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    run(editing ? `/api/categories/${editing._id}` : "/api/categories", { method: editing ? "PATCH" : "POST", body });
  }

  return (
    <>
      <form key={formKey} onSubmit={save} className="max-w-md space-y-2">
        <input name="name" required minLength={3} defaultValue={editing?.name} placeholder="Name" className={input} />
        <textarea name="description" required minLength={10} defaultValue={editing?.description} placeholder="Description" className={input} />
        <input name="image" type="url" required defaultValue={editing?.image} placeholder="Image URL" className={input} />
        <button className="rounded-lg px-4 py-2">{editing ? "Update" : "Add"} category</button>
        {editing && <button type="button" onClick={() => reset(null)} className="ml-2 rounded-lg px-4 py-2">Cancel</button>}
      </form>
      {error && <p>{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {data?.map((c) => (
          <article key={c._id} className="rounded-xl border border-border bg-card p-4">
            <img src={c.image} alt={c.name} className="aspect-video w-full rounded-lg object-cover" />
            <h3 className="font-semibold">{c.name}</h3>
            <p className="text-sm">{c.description}</p>
            <div className="mt-2 flex gap-2">
              <button onClick={() => reset(c)} className="rounded-lg px-3 py-1">Edit</button>
              <ConfirmButton label="Delete" message={`Delete ${c.name}?`} onConfirm={() => run(`/api/categories/${c._id}`, { method: "DELETE" })} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}