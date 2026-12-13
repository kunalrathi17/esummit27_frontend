import { cache } from "react";
import { sampleEvents } from "@/features/events/data/sample-events";
import type { SummitEvent } from "@/features/events/types/event";

export const getAllEvents = cache(async (): Promise<SummitEvent[]> => {
  return sampleEvents.filter((event) => event.status === "published");
});

export async function getEventBySlug(slug: string) {
  return (await getAllEvents()).find((event) => event.slug === slug);
}
