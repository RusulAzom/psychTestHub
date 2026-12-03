import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";
import { getArticleBySlug } from "@/lib/articles";

export const dynamic = "force-dynamic";

export interface ArticleDetailProps {
  params: { slug: string };
}

export function generateMetadata({ params }: ArticleDetailProps): Metadata {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return {
      title: "Article not found | PsychTestHub Blog",
      description: "The requested article could not be found.",
    };
  }

  return {
    title: `${article.title} | PsychTestHub Blog`,
    description: article.description,
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
  };
}

export default function ArticleDetailPage({ params }: ArticleDetailProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar />

      <main className="flex-grow">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#94A3B8] hover:text-white transition-colors mb-8"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Blog
          </Link>

          <span className="badge badge-purple mb-4">{article.category}</span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#94A3B8] mt-4">
            <span>{article.author}</span>
            <span className="w-1 h-1 rounded-full bg-[#475569]" />
            <span>{article.date}</span>
            <span className="w-1 h-1 rounded-full bg-[#475569]" />
            <span>{article.readTime}</span>
          </div>

          {article.hook ? (
            <p className="mt-8 text-lg sm:text-xl text-[#CBD5E1] leading-relaxed font-medium">
              {article.hook}
            </p>
          ) : null}

          <div
            className="mt-8 space-y-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed [&_p]:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />

          <div className="mt-10 p-6 rounded-3xl bg-white/5 border border-white/10">
            <p className="text-sm font-bold text-white mb-2">
              Want to learn more about yourself?
            </p>
            <Link
              href={article.primary_test_url}
              className="inline-flex items-center gap-1.5 text-[#22D3EE] font-bold hover:underline"
            >
              Take the {article.primary_test_name} Assessment
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <footer className="mt-8 text-sm text-[#94A3B8]">
            <p>
              This article is provided for educational and self-reflection purposes only.
              It does not constitute a clinical diagnosis or professional medical advice.
            </p>
          </footer>
        </article>
      </main>

      <Footer />
      <BottomNav />
      <ScrollToTopButton />
    </div>
  );
}
