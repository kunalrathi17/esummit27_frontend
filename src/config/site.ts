const origin = new URL(process.env.SITE_URL ?? "http://localhost:3000");
if (!["https:", "http:"].includes(origin.protocol) || origin.href !== origin.origin + "/") {
  throw new Error("SITE_URL must be an absolute HTTP(S) origin.");
}

export const site = {
  name: "E-Summit | IIIT Nagpur",
  description: "Explore E-Summit at IIIT Nagpur, including its events, speakers and programme.",
  origin: origin.origin,
  shareImage: "/og-image.png",
};

export function absoluteUrl(path: string) {
  return new URL(path, site.origin).href;
}
