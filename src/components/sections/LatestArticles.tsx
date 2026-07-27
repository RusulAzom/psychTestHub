import React from "react";
import { translations } from "@/data/translations";
import { articles } from "@/data/articles";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

export const LatestArticles: React.FC = () => {
  const t = translations.en.articlesSec;

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "personality":
        return "text-brand-purple bg-brand-purple-light border-brand-purple/10";
      case "relationships":
        return "text-brand-pink bg-brand-pink-light border-brand-pink/10";
      default:
        return "text-brand-teal bg-brand-teal-light border-brand-teal/10";
    }
  };

  return (
    <section className="w-full py-16 bg-gray-50/20 border-y border-gray-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="text-left max-w-2xl flex flex-col gap-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-purple tracking-tight">
              {t.title}
            </h2>
            <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          
          <Link href="#" className="inline-flex items-center gap-1 text-sm font-bold text-brand-purple hover:text-brand-purple-accent hover:underline transition-all">
            <span>View All Articles</span>
            <span>→</span>
          </Link>
        </div>

        {/* Grid of Articles (3 columns on desktop, 1 col on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article) => (
            <Card
              key={article.id}
              hoverable
              padding="md"
              className="flex flex-col h-full bg-white border border-gray-100 relative group/card"
            >
              {/* Category Badge & Meta */}
              <div className="flex items-center justify-between w-full mb-5">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <span className="text-[11px] font-bold text-gray-400">
                  {article.readTime}
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex flex-col text-left gap-3 flex-grow">
                <h3 className="text-lg sm:text-xl font-bold text-brand-purple group-hover/card:text-brand-purple-accent transition-colors duration-200 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-3">
                  {article.description}
                </p>
              </div>

              {/* Author & Read More Row */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-5 mt-6 w-full">
                <div className="text-left">
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    Author
                  </div>
                  <div className="text-xs font-bold text-gray-700 mt-0.5">
                    {article.author}
                  </div>
                </div>
                
                <Link href="#" className="inline-flex items-center text-xs font-bold text-brand-teal group-hover/card:text-brand-teal-dark group-hover/card:underline transition-colors gap-0.5">
                  <span>{t.readMore}</span>
                  <span>→</span>
                </Link>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
export default LatestArticles;
