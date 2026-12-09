import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-label",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rhenel.s | AI Video Editor",
  description:
    "Faceless short-form videos by Rhenel Jhon Sajol: script, AI voice, 2D and 3D animation, captions and edit, ready to post.",
  openGraph: {
    title: "Rhenel.s | AI Video Editor",
    description: "Videos that stop the scroll: stick-figure stories, 3D animation, explainers and music videos.",
    images: ["/videos/jesus-part-1.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable} antialiased`}>
      <body className="min-h-screen bg-bg font-sans text-ink">{children}</body>
    </html>
  );
}
