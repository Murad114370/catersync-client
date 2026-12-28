import Link from "next/link";
import type { Package } from "../types";

export function PackageCard({ item }: { item: Package }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <img
        src={item.images[0]}
        alt={item.name}
        className="aspect-4/3 w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-sm text-primary">{item.category?.name}</p>
        <h3 className="line-clamp-1 text-xl font-semibold">{item.name}</h3>
        <p className="line-clamp-2 text-sm opacity-80">{item.description}</p>
        <p className="mt-auto font-semibold">
          ৳{item.pricePerPerson} / person · Min {item.minGuests}
        </p>
        <Link
          href={`/packages/${item._id}`}
          className="rounded-lg bg-accent py-2 text-center font-medium text-accent-foreground transition hover:bg-[#C99634]"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}