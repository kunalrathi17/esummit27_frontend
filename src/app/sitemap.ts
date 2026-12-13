import type { MetadataRoute } from "next";
import { publicNavigation } from "@/config/navigation";
import { absoluteUrl } from "@/config/site";
import { getAllEvents } from "@/features/events/api/events";
import { eventPath } from "@/features/events/utils/event-path";
import { speakers } from "@/features/speakers/data/speakers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getAllEvents();
  return [
    ...publicNavigation.map(({ href }) => href),
    ...events.map(({ slug }) => eventPath(slug)),
    ...speakers.map(({ slug }) => `/speakers/${slug}`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
