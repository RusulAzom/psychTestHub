"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { BlogArticleMeta } from "@/lib/articles";

interface BlogGridProps {
  articles: BlogArticleMeta[];
}

const PAGE_SIZE = 9;

function getPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("ellipsis");
  for (let index = start; index <= end; index += 1) pages.push(index);
  if (end < total - 1) pages.push("ellipsis");

  pages.push(total);
  return pages;
}

const CATEGORY_STYLES: Record<
  string,
  { icon: string; badge: string; gradient: string }
> = {
  "Personality & Intelligence": {
    icon: "🧠",
    badge: "text-[#A78BFA] bg-[#8B5CF6]/10 border-[#8B5CF6]/30",
    gradient: "from-[#8B5CF6]/30 via-[#8B5CF6]/10 to-[#06B6D4]/10",
  },
  Personality: {
    icon: "🧠",
    badge: "text-[#A78BFA] bg-[#8B5CF6]/10 border-[#8B5CF6]/30",
    gradient: "from-[#8B5CF6]/30 via-[#8B5CF6]/10 to-[#06B6D4]/10",
  },
  Relationships: {
    icon: "❤️",
    badge: "text-[#F472B6] bg-[#EC4899]/10 border-[#EC4899]/30",
    gradient: "from-[#EC4899]/30 via-[#EC4899]/10 to-[#8B5CF6]/10",
  },
  "Mind & Dark Triad": {
    icon: "🧘",
    badge: "text-[#22D3EE] bg-[#06B6D4]/10 border-[#06B6D4]/30",
    gradient: "from-[#06B6D4]/30 via-[#06B6D4]/10 to-[#3B82F6]/10",
  },
  "Mind & Behavior": {
    icon: "🧘",
    badge: "text-[#22D3EE] bg-[#06B6D4]/10 border-[#06B6D4]/30",
    gradient: "from-[#06B6D4]/30 via-[#06B6D4]/10 to-[#3B82F6]/10",
  },
  "Career & Wellness": {
    icon: "🌱",
    badge: "text-[#34D399] bg-[#10B981]/10 border-[#10B981]/30",
    gradient: "from-[#10B981]/30 via-[#06B6D4]/10 to-[#3B82F6]/10",
  },
};

const DEFAULT_STYLE = {
  icon: "📖",
  badge: "text-[#22D3EE] bg-[#06B6D4]/10 border-[#06B6D4]/30",
  gradient: "from-[#06B6D4]/30 via-[#3B82F6]/10 to-[#8B5CF6]/10",
};

export default function BlogGrid({ articles }: BlogGridProps) {
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((article) => article.category)));
    return ["all", ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    if (category === "all") return articles;
    return articles.filter((article) => article.category === category);
  }, [articles, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const startIndex = (page - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, filtered.length);
  const paginated = filtered.slice(startIndex, endIndex);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    const target = Math.min(Math.max(1, nextPage), totalPages);
    if (target === page) return;
    setPage(target);
    requestAnimationFrame(() => {
      gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div className="w-full" ref={gridTopRef}>
      {/* Category filters */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1 mb-6 sm:justify-center sm:flex-wrap">
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40 flex-shrink-0 ${
                active
                  ? "bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white"
                  : "bg-white/5 border border-white/10 text-[#94A3B8] hover:text-white hover:bg-white/10"
              }`}
            >
              <span>{cat === "all" ? "📚" : CATEGORY_STYLES[cat]?.icon ?? DEFAULT_STYLE.icon}</span>
              <span>{cat === "all" ? "All Articles" : cat}</span>
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <p className="text-center text-xs sm:text-sm text-[#94A3B8] font-medium mb-8">
        {filtered.length > 0 ? (
          <>
            Showing{" "}
            <span className="text-white font-bold">
              {startIndex + 1}–{endIndex}
            </span>{" "}
            of <span className="text-white font-bold">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "article" : "articles"}
          </>
        ) : (
          <>No articles to show</>
        )}
      </p>

      {/* Article grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {paginated.map((article) => {
          const style = CATEGORY_STYLES[article.category] ?? DEFAULT_STYLE;
          return (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-[#8B5CF6]/40 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/50"
            >
              {/* Banner */}
              <div
                className={`relative h-36 sm:h-40 bg-gradient-to-br ${style.gradient} flex items-center justify-center`}
              >
                <span className="text-6xl opacity-90 group-hover:scale-110 transition-transform duration-300">
                  {style.icon}
                </span>
                <span
                  className={`absolute top-4 left-4 inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${style.badge}`}
                >
                  {article.category}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-grow p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[11px] font-bold text-[#94A3B8] mb-3">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 rounded-full bg-[#475569]" />
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-lg font-extrabold text-white leading-snug line-clamp-2 group-hover:text-[#22D3EE] transition-colors duration-200">
                  {article.title}
                </h3>
                <p className="text-sm text-[#94A3B8] font-medium leading-relaxed line-clamp-3 mt-2 flex-grow">
                  {article.description}
                </p>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-5">
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#64748B] font-bold uppercase tracking-wider">
                      Author
                    </div>
                    <div className="text-xs font-bold text-white mt-0.5 truncate">
                      {article.author}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#22D3EE] flex-shrink-0">
                    Read
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          className="mt-12 flex flex-col items-center gap-4"
          aria-label="Blog pagination"
        >
          <div className="flex items-center justify-center gap-1.5 sm:gap-2">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              aria-label="Previous page"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 sm:px-4 rounded-full text-sm font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#8B5CF6]/40 transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">Previous</span>
            </button>

            <div className="flex items-center gap-1.5">
              {getPageNumbers(page, totalPages).map((pageNumber, index) =>
                pageNumber === "ellipsis" ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="px-1 text-sm font-bold text-[#64748B]"
                    aria-hidden="true"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={pageNumber}
                    onClick={() => handlePageChange(pageNumber)}
                    aria-current={pageNumber === page ? "page" : undefined}
                    aria-label={`Page ${pageNumber}`}
                    className={`h-10 min-w-10 px-3 rounded-full text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40 ${
                      pageNumber === page
                        ? "gradient-primary text-white shadow-lg shadow-brand-purple/30"
                        : "bg-white/5 border border-white/10 text-[#94A3B8] hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {pageNumber}
                  </button>
                )
              )}
            </div>

            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              aria-label="Next page"
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 sm:px-4 rounded-full text-sm font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#8B5CF6]/40 transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40"
            >
              <span className="hidden sm:inline">Next</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <p className="text-xs font-medium text-[#64748B]">
            Page <span className="text-white font-bold">{page}</span> of{" "}
            <span className="text-white font-bold">{totalPages}</span>
          </p>
        </nav>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">📭</div>
          <h3 className="text-lg font-extrabold text-white mb-2">No articles found</h3>
          <p className="text-sm text-[#94A3B8] mb-4">
            Try another category to keep exploring.
          </p>
          <button
            onClick={() => handleCategoryChange("all")}
            className="text-[#22D3EE] text-sm font-bold hover:text-[#06B6D4] transition-colors"
          >
            Show all articles
          </button>
        </div>
      )}
    </div>
  );
}
