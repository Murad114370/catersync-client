import { BookingForm } from "@/features/bookings/BookingForm";
import { requireUser } from "@/lib/guard";

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("customer");
  return <BookingForm packageId={(await params).id} />;
}