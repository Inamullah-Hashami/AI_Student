import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Student Assistant",
  description: "Your thoughtful companion for learning, revision, and study planning.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
