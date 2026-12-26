"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export function BookButton({ packageId }: { packageId: string }) {
  const { data, isPending } = authClient.useSession();

  // সেশন লোড হওয়া পর্যন্ত কিছু দেখাবে না
  if (isPending) return null;

  // লগইন করা থাকলে এবং role যদি customer না হয় (অর্থাৎ manager/admin হয়)
  if (data && data.user.role !== "customer") {
    return (
      <p className="rounded-lg border bg-amber-50 px-4 py-2 text-sm text-amber-800">
        Only customers can book.
      </p>
    );
  }

  // customer হলে book পেজে যাবে, আর guest হলে login পেজে যাবে
  return (
    <Link
      href={data ? `/packages/${packageId}/book` : "/login"}
      className="inline-block rounded-lg bg-primary px-5 py-3 text-primary-foreground"
    >
      Book This Package
    </Link>
  );
}