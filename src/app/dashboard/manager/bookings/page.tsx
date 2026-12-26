import { ManagerBookings } from "@/features/bookings/ManagerBookings";

export default function RequestsPage() {
  return <ManagerBookings statuses={["pending", "rejected", "cancelled"]} />;
}