import { ManagerBookings } from "@/features/bookings/ManagerBookings";

const groups = [
  ["Upcoming", "confirmed", "preparation"],
  ["Ongoing", "in_progress"],
  ["Completed", "completed"],
] as const;

export default function EventsPage() {
  return (
    <div className="space-y-8">
      {groups.map(([title, ...statuses]) => (
        <section key={title} className="space-y-3">
          <h2 className="font-heading text-xl font-semibold text-primary">{title}</h2>
          <ManagerBookings statuses={[...statuses]} />
        </section>
      ))}
    </div>
  );
}