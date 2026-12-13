import type { SummitEvent } from "@/features/events/types/event";

// Development fixtures. Replace with approved programme content before launch.
export const sampleEvents: SummitEvent[] = [
  {
    slug: "sample-workshop",
    title: "Sample workshop",
    description: "A demonstration record for a workshop detail page.",
    status: "published",
  },
  {
    slug: "sample-panel",
    title: "Sample panel",
    description: "A demonstration record for a panel discussion detail page.",
    status: "published",
  },
  {
    slug: "sample-draft",
    title: "Sample draft",
    description: "An unpublished fixture used to verify publication filtering.",
    status: "draft",
  },
];
