"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import type { Category, Package } from "../types";

export type EditablePackage = Package & {
  categoryId: string;
  additionalInfo?: string;
  isAvailable: boolean;
};

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#1B2E40] focus:border-[#1B2E40] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A643]/40";
const emptyItem = {
  name: "",
  description: "",
  category: "Main Course",
  image: undefined as string | undefined,
};

export function PackageForm({
  initial,
  backTo = "/dashboard/manager/packages",
}: {
  initial?: EditablePackage;
  backTo?: string;
}) {
  const router = useRouter();
  const categories = useApi<Category[]>("/api/categories");
  const [images, setImages] = useState(initial?.images ?? []);
  const [items, setItems] = useState(initial?.menuItems ?? [emptyItem]);
  const [busy, setBusy] = useState(false);

  async function upload(file: File | undefined, done: (url: string) => void) {
    if (!file) return;
    setBusy(true);
    const body = new FormData();
    body.set("image", file);
    const res = await fetch("/api/upload", { method: "POST", body });
    const result = await res.json().catch(() => ({}));
    if (res.ok) done(result.url);
    else toast.error(result.message ?? "Upload failed");
    setBusy(false);
  }

  const setItem = (i: number, change: Partial<typeof emptyItem>) =>
    setItems((list) => list.map((m, n) => (n === i ? { ...m, ...change } : m)));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!images.length) {
      toast.error("Add a package image");
      return;
    }
    const v = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      await api(initial ? `/api/packages/${initial._id}` : "/api/packages", {
        method: initial ? "PATCH" : "POST",
        body: JSON.stringify({
          name: v.name,
          description: v.description,
          categoryId: v.categoryId,
          additionalInfo: v.additionalInfo,
          pricePerPerson: Number(v.pricePerPerson),
          minGuests: Number(v.minGuests),
          isAvailable: v.isAvailable === "on",
          images,
          menuItems: items,
        }),
      });
      toast.success("Package saved");
      router.push(backTo);
    } catch (error) {
      toast.error((error as Error).message);
      setBusy(false);
    }
  }

  if (!categories.data) {
    return <p className="text-sm text-slate-500">{categories.error || "Loading..."}</p>;
  }

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-3 text-[#1B2E40]">
      <input
        name="name"
        required
        minLength={3}
        defaultValue={initial?.name}
        placeholder="Package name"
        className={input}
      />
      <textarea
        name="description"
        required
        minLength={20}
        defaultValue={initial?.description}
        placeholder="Description (20+ characters)"
        className={input}
      />
      <select
        name="categoryId"
        required
        defaultValue={initial?.categoryId ?? ""}
        className={input}
      >
        <option value="">Select category</option>
        {categories.data.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>
      <input
        name="pricePerPerson"
        type="number"
        required
        min={1}
        defaultValue={initial?.pricePerPerson}
        placeholder="Price per person"
        className={input}
      />
      <input
        name="minGuests"
        type="number"
        required
        min={1}
        defaultValue={initial?.minGuests}
        placeholder="Minimum guests"
        className={input}
      />
      <textarea
        name="additionalInfo"
        defaultValue={initial?.additionalInfo}
        placeholder="Additional information"
        className={input}
      />
      <label className="flex items-center gap-2 text-sm font-medium text-[#1B2E40]">
        <input
          name="isAvailable"
          type="checkbox"
          defaultChecked={initial?.isAvailable ?? true}
        />
        Available
      </label>

      <p className="font-semibold text-[#1B2E40]">Package image</p>
      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          upload(e.target.files?.[0], (url) => setImages((l) => [...l, url].slice(-6)))
        }
      />
      <div className="flex flex-wrap gap-2">
        {images.map((src) => (
          <button
            type="button"
            key={src}
            title="Remove"
            onClick={() => setImages(images.filter((x) => x !== src))}
            className="bg-transparent p-0 hover:bg-transparent"
          >
            <img src={src} alt="Package" className="size-20 rounded-lg object-cover" />
          </button>
        ))}
      </div>

      <p className="font-semibold text-[#1B2E40]">Menu items</p>
      {items.map((m, i) => (
        <fieldset
          key={i}
          className="space-y-2 rounded-xl border border-slate-200 bg-white p-3"
        >
          <input
            required
            minLength={2}
            value={m.name}
            onChange={(e) => setItem(i, { name: e.target.value })}
            placeholder="Item name"
            className={input}
          />
          <input
            required
            minLength={5}
            value={m.description}
            onChange={(e) => setItem(i, { description: e.target.value })}
            placeholder="Short description"
            className={input}
          />
          <select
            value={m.category}
            onChange={(e) => setItem(i, { category: e.target.value })}
            className={input}
          >
            {["Appetizer", "Main Course", "Dessert", "Beverage"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              upload(e.target.files?.[0], (url) => setItem(i, { image: url }))
            }
          />
          {m.image && (
            <img src={m.image} alt={m.name} className="size-16 rounded object-cover" />
          )}
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => setItems(items.filter((_, n) => n !== i))}
              className="bg-transparent text-sm text-red-700 hover:bg-transparent hover:underline"
            >
              Remove item
            </button>
          )}
        </fieldset>
      ))}
      <button
        type="button"
        onClick={() => setItems([...items, emptyItem])}
        className="bg-transparent text-sm font-medium text-[#1B2E40] underline hover:bg-transparent"
      >
        + Add menu item
      </button>
      <button
        type="submit"
        disabled={busy}
        className="block w-full rounded-lg bg-[#D8A643] py-2 font-semibold text-[#1B2E40] transition hover:bg-[#C99634] disabled:opacity-60"
      >
        {busy ? "Please wait..." : "Save Package"}
      </button>
    </form>
  );
}