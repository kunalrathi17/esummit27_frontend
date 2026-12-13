import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Summit 27",
  description: "E-Summit 27 frontend",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
