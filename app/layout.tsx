import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pixel Culture — Design Tools, Agents, Library, Community",
  description:
    "Pixel Culture is a design ecosystem: Buddies tools and extensions, agentic skills that generate designs from Pixel Culture assets, a library of assets and rules for AI agents, and a creative community.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
