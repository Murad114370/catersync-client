import Link from "next/link";
import { notFound } from "next/navigation";
import type { Package } from "@/features/packages/types";

type Details = Package & {
  additionalInfo?: string;
  manager: { name?: string; business?: { businessName?: string; address?: string } | null };
};

export default async function PackageDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/packages/${id}`, { cache: "no-store" });
  if (res.status === 404 || res.status === 400) notFound();
  if (!res.ok) throw new Error("Could not load package");
  const item: Details = (await res.json()).data;

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
      <div className="grid gap-3 sm:grid-cols-2">
        {item.images.map((src, i) => (
          <img key={i} src={src} alt={`${item.name} ${i + 1}`} className="aspect-4/3 w-full rounded-xl object-cover" />
        ))}
      </div>

      <div className="space-y-3">
        <p className="text-primary">{item.category?.name}</p>
        <h1 className="text-3xl font-bold">{item.name}</h1>
        <p>{item.description}</p>
        <p className="text-xl font-semibold">৳{item.pricePerPerson} / person · Minimum {item.minGuests} guests</p>
        <Link href={`/packages/${id}/book`} className="inline-block rounded-lg bg-primary px-5 py-3 text-primary-foreground">
          Book This Package
        </Link>
      </div>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-primary">Menu Items</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {item.menuItems.map((m, i) => (
            <div key={i} className="flex gap-3 rounded-xl border bg-white p-4">
              {m.image && <img src={m.image} alt={m.name} className="size-20 rounded-lg object-cover" />}
              <div>
                <p className="font-semibold">{m.name}</p>
                <p className="text-xs text-primary">{m.category}</p>
                <p className="text-sm">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {item.additionalInfo && <p>{item.additionalInfo}</p>}

      <section className="rounded-xl border bg-white p-5">
        <h2 className="text-xl font-semibold">Catering Partner</h2>
        <p>{item.manager.business?.businessName ?? item.manager.name}</p>
        <p className="text-sm">{item.manager.business?.address}</p>
      </section>
    </div>
  );
}