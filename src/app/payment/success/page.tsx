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
    <Suspense fallback={<main className="py-32 text-center">Loading...</main>}>
      <VerifyContent searchParams={searchParams} />
    </Suspense>
  );
}