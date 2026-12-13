import { getAllEvents } from "@/features/events/api/events";
import EventsPage from "@/features/events/components/EventsPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata("Events", "Browse published E-Summit events.", "/events");

export default async function Page() {
  return <EventsPage events={await getAllEvents()} />;
}
