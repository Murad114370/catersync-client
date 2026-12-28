import Link from "next/link";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 p-8 md:grid-cols-4">
        <div>
          <Link
            href="/"
            aria-label="CaterSync Home"
            className="inline-flex rounded-2xl bg-white px-3 py-2 shadow-xs"
          >
            <BrandLogo variant="default" />
          </Link>
          <p className="mt-3 text-sm">Plan, book and manage event catering in one place.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/packages">Services</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p>Chattogram, Bangladesh</p>
          <a href="mailto:murad@gmail.com">murad@gmail.com</a>
          <a href="https://x.com" target="_blank" rel="noreferrer">𝕏</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
        </div>
        <div>
          <p className="mb-2">Newsletter</p>
          <input
            type="email"
            placeholder="Your email"
            className="w-full rounded-lg bg-white px-3 py-2 text-black"
          />
          <button
            type="button"
            className="mt-2 rounded-lg bg-accent px-4 py-2 font-medium text-accent-foreground transition hover:bg-[#C99634]"
          >
            Subscribe
          </button>
        </div>
      </div>
      <p className="border-t border-white/20 p-4 text-center text-sm">© 2026 CaterSync. All rights reserved.</p>
    </footer>
  );
}