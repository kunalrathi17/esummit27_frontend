import { notFound } from "next/navigation";
import { getAllEvents, getEventBySlug } from "@/features/events/api/events";
import { EventDetails } from "@/features/events/components/EventDetails";
import { eventPath } from "@/features/events/utils/event-path";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

type Props = PageProps<"/events/[slug]">;

async function resolveEvent({ params }: Props) {
  return (await getEventBySlug((await params).slug)) ?? notFound();
}

export async function generateStaticParams() {
  return (await getAllEvents()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props) {
  const event = await resolveEvent(props);
  return pageMetadata(event.title, event.description, eventPath(event.slug));
}

export default async function Page(props: Props) {
  return <EventDetails event={await resolveEvent(props)} />;
}
