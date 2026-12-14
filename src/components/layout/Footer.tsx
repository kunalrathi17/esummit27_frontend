import { site } from "@/config/site";

export function Footer() {
  return <footer className="site-footer border-t p-4">{site.name}</footer>;
}
