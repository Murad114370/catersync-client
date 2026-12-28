import { Suspense } from "react";
import { VerifyPayment } from "@/features/payments/VerifyPayment";

async function VerifyContent({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  return <VerifyPayment sessionId={session_id ?? ""} />;
}

export default function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex max-w-md flex-col items-center px-4 py-32 text-center">
          <div className="w-full rounded-2xl border border-accent/40 bg-card p-8 text-card-foreground shadow-xs">
            <p className="animate-pulse font-heading text-lg font-medium text-primary">
              Loading...
            </p>
          </div>
        </main>
      }
    >
      <VerifyContent searchParams={searchParams} />
    </Suspense>
  );
}