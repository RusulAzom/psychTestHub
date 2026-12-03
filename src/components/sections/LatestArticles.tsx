import React from "react";
import { translations } from "@/data/translations";
import { getAllArticles } from "@/lib/articles";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

export const LatestArticles: React.FC = () => {
  const t = translations.en.articlesSec;
  const articles = getAllArticles().slice(0, 3);

  return (
    <section className="w-full py-16 bg-[#0F172A] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="text-left max-w-2xl flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] font-medium leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-bold text-brand-purple hover:text-brand-pink-dark hover:underline transition-all">
            <span>View All Articles</span>
            <span>→</span>
          </Link>
        </div>

        {/* Grid of Articles (3 columns on desktop, 1 col on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article) => (
            <Card
              key={article.slug}
              hoverable
              padding="md"
              className="card-dark flex flex-col h-full relative group/card"
            >
              {/* Category Badge & Meta */}
              <div className="flex items-center justify-between w-full mb-5">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border text-brand-pink`}>
                  {article.category}
                </span>
                <span className="text-[11px] font-bold text-[#94A3B8]">
                  {article.readTime}
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex flex-col text-left gap-3 flex-grow">
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover/card:text-brand-purple transition-colors duration-200 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-[#94A3B8] font-medium leading-relaxed line-clamp-3">
                  {article.description}
                </p>
              </div>

              {/* Author & Read More Row */}
              <div className="flex items-center justify-between border-t border-white/10 pt-5 mt-6 w-full">
                <div className="text-left">
                  <div className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider">
                    Author
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    {article.author}
                  </div>
                </div>
                
                <Link href={`/blog/${article.slug}`} className="inline-flex items-center text-xs font-bold text-brand-purple group-hover/card:text-brand-purple-dark group-hover/card:underline transition-colors gap-0.5">
                  <span>{t.readMore}</span>
                  <span>→</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          <Link
            href="/blog"
            className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white gradient-primary hover:shadow-lg hover:shadow-brand-purple/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>View All Articles</span>
            <svg
              className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
};
export default LatestArticles;
