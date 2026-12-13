import Link from "next/link";
import type { SummitEvent } from "@/features/events/types/event";
import { eventPath } from "@/features/events/utils/event-path";

export default function EventsPage({ events }: { events: SummitEvent[] }) {
  return (
    <>
      <h1>Events</h1>
      <ul>
        {events.map((event) => (
          <li key={event.slug}><Link href={eventPath(event.slug)}>{event.title}</Link></li>
        ))}
      </ul>
    </>
  );
}
