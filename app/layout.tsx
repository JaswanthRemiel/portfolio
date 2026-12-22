import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { content } from "@/lib/content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const { profile } = content();

export const metadata: Metadata = {
  title: profile.title,
  description: profile.description,
  // shortcut: assumes the site lives at remiel.in; change if it moves
  metadataBase: new URL("https://remiel.in"),
  openGraph: { title: profile.title, description: profile.description, type: "website" },
  twitter: { card: "summary_large_image", title: profile.title, description: profile.description },
};

export const viewport: Viewport = {
  themeColor: "#1b3a5c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-theme="winter" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
