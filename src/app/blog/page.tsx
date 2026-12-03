import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";
import BlogGrid from "@/components/blog/BlogGrid";
import { getAllArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL("https://psych-test-hub.vercel.app"),
  title: "Blog | Psychology Insights & Guides | PsychTestHub",
  description:
    "Read science-backed psychology articles about personality, relationships, mental health, and personal growth. Learn about psychological concepts and take free assessments.",
  keywords: [
    "psychology blog",
    "psychology articles",
    "personality insights",
    "relationship psychology",
    "mental health guides",
    "self discovery",
  ],
  authors: [{ name: "PsychTestHub Team" }],
  openGraph: {
    title: "Blog | Psychology Insights & Guides | PsychTestHub",
    description:
      "Science-backed psychology articles on personality, relationships, mental health, and personal growth.",
    url: "https://psych-test-hub.vercel.app/blog",
    siteName: "PsychTestHub",
    images: [
      {
        url: "/hero-cover.png",
        width: 1200,
        height: 630,
        alt: "PsychTestHub - Psychology Blog",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Psychology Insights & Guides | PsychTestHub",
    description:
      "Science-backed psychology articles on personality, relationships, mental health, and personal growth.",
    images: ["/hero-cover.png"],
  },
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar />

      <main className="flex-grow">
        {/* Hero header */}
        <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-brand-purple/20 to-transparent blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-gradient-to-tl from-[#06B6D4]/15 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-6 animate-fade-in">
                <span className="text-[#22D3EE] text-sm">📝</span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  Science-backed insights
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
                Psychology <span className="text-gradient-primary">Blog</span>
              </h1>

              <p className="text-lg sm:text-xl text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
                Explore evidence-based guides on personality, relationships, and mental
                wellbeing, written to help you understand yourself a little better.
              </p>
            </div>
          </div>
        </section>

        {/* Articles */}
        <section className="py-12 sm:py-16 bg-[#0B1220] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BlogGrid articles={articles} />
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
      <ScrollToTopButton />
    </div>
  );
}
