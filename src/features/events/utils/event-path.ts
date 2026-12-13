export function eventPath(slug: string) {
  return `/events/${encodeURIComponent(slug)}`;
}
