import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-12 text-foreground">
      <h1 className="text-3xl font-semibold text-primary">About CaterSync</h1>
      <p className="leading-relaxed text-muted-foreground">
        CaterSync connects customers with professional catering businesses for
        weddings, corporate meetings, birthdays and family gatherings.
      </p>

      <h2 className="text-xl font-semibold text-primary">Our goal</h2>
      <p className="leading-relaxed text-muted-foreground">
        Clear prices, complete menus and simple booking, without calling many
        businesses one by one.
      </p>

      <h2 className="text-xl font-semibold text-primary">How payment works</h2>
      <p className="leading-relaxed text-muted-foreground">
        You pay the full amount only after your event has been completed.
      </p>

      <div className="pt-2">
        <Link
          href="/packages"
          className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:bg-[#C99634]"
        >
          Explore Catering Services
        </Link>
      </div>
    </div>
  );
}