import Link from "next/link";
import { PackageCard } from "@/features/packages/components/PackageCard";
import type { Category, Package } from "@/features/packages/types";

const API = process.env.NEXT_PUBLIC_API_URL;
const input = "rounded-lg border bg-white px-3 py-2";

async function get(path: string) {
  const res = await fetch(`${API}/api/${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load packages");
  return res.json();
}

export default async function PackagesPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  // খালি value বাদ, নাহলে maxPrice="" কে API 0 ধরবে
  const params = Object.fromEntries(Object.entries(await searchParams).filter(([, v]) => v));
  const query = new URLSearchParams(params).toString();

  const [result, categories] = await Promise.all([get(`packages?${query}`), get("categories")]);
  const pageLink = (page: number) => `/packages?${new URLSearchParams({ ...params, page: String(page) })}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <h1 className="text-3xl font-semibold text-primary">Catering Packages</h1>

      <form key={query} action="/packages" className="grid gap-3 md:grid-cols-6">
        <input name="search" placeholder="Search by name" defaultValue={params.search} className={`${input} md:col-span-2`} />
        <select name="category" defaultValue={params.category ?? ""} className={input}>
          <option value="">All categories</option>
          {categories.data.map((c: Category) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input name="minPrice" type="number" min={0} placeholder="Min ৳" defaultValue={params.minPrice} className={input} />
        <input name="maxPrice" type="number" min={0} placeholder="Max ৳" defaultValue={params.maxPrice} className={input} />
        <select name="sort" defaultValue={params.sort ?? "newest"} className={input}>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <button className="rounded-lg bg-accent py-2 font-medium text-accent-foreground transition hover:bg-[#C99634]">
          Apply
        </button>
        <Link href="/packages" className="py-2 underline">Clear filters</Link>
      </form>

      <p>{result.total} packages found</p>

      {result.data.length === 0 ? (
        <p className="py-10 text-center">No packages match your filters.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {result.data.map((item: Package) => <PackageCard key={item._id} item={item} />)}
        </div>
      )}

      {result.totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          {result.page > 1 && <Link href={pageLink(result.page - 1)}>← Previous</Link>}
          <span>Page {result.page} of {result.totalPages}</span>
          {result.page < result.totalPages && <Link href={pageLink(result.page + 1)}>Next →</Link>}
        </div>
      )}
    </div>
  );
}