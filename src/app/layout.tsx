import type { Metadata } from "next";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.name,
  description: site.description,
  icons: { icon: "/favicon.ico" },
  openGraph: { siteName: site.name, type: "website", images: [site.shareImage] },
  twitter: { card: "summary_large_image", images: [site.shareImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
