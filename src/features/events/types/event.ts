export interface SummitEvent {
  slug: string;
  title: string;
  description: string;
  status: "draft" | "published";
  startDate?: string;
  venue?: string;
}
