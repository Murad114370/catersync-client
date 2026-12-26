import { ManagerBookings } from "@/features/bookings/ManagerBookings";

const groups = [["Upcoming", "confirmed", "preparation"], ["Ongoing", "in_progress"], ["Completed", "completed"]];

export default function EventsPage() {
  return groups.map(([title, ...statuses]) => (
    <section key={title} className="space-y-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      <ManagerBookings statuses={statuses} />
    </section>
  ));
}