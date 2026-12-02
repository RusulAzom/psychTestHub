import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2D0C57",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://psych-test-hub.vercel.app"),
  title: "PsychTestHub | Scientifically Validated Psychology Tests",
  description: "Discover yourself with free, scientifically validated psychology tests. Get instant, deep insights into your personality, attachment style, and dark traits with no registration required.",
  keywords: ["psychology tests", "personality test", "attachment style test", "big five personality", "ocean", "dark triad test", "free test", "no signup", "mental health self-assessment"],
  authors: [{ name: "PsychTestHub Team" }],
  verification: {
    google: "ovnP-69alcLGO--azfwuO8WqPehyjWS5B3CeGXROS5E",
  },
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "PsychTestHub | Scientifically Validated Psychology Tests",
    description: "Discover yourself with free, scientifically validated psychology tests. Get instant, deep insights into your personality, attachment style, and dark traits with no registration required.",
    url: "https://psych-test-hub.vercel.app",
    siteName: "PsychTestHub",
    images: [
      {
        url: "/hero-cover.png",
        width: 1200,
        height: 630,
        alt: "PsychTestHub - Profile silhouette with glowing neural network brain",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PsychTestHub | Scientifically Validated Psychology Tests",
    description: "Discover yourself with free, scientifically validated psychology tests. Get instant, deep insights into your personality, attachment style, and dark traits.",
    images: ["/hero-cover.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col bg-white text-gray-900`}>
        {children}
        <AnalyticsScripts />
        <Analytics />
      </body>
    </html>
  );
}
