"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";

interface Test {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  questionCount: number;
  durationMinutes: number;
  isPopular?: boolean;
  isTrending?: boolean;
  scientificBasis: string;
  icon?: string;
}

interface TestSearchProps {
  tests: Test[];
}

const getTestHref = (testId: string) => {
  if (testId === "big-five") return "/test/big-five";
  if (testId === "adhd") return "/test/adhd";
  if (testId === "attachment-style") return "/test/attachment-style";
  if (testId === "anxiety-gad7") return "/test/anxiety-gad7";
  if (testId === "love-language") return "/test/love-language";
  if (testId === "dark-triad") return "/test/dark-triad";
  if (testId === "depression") return "/test/depression";
  if (testId === "stress") return "/test/stress";
  if (testId === "iq") return "/test/iq";
  if (testId === "career") return "/test/career";
  if (testId === "self-esteem") return "/test/self-esteem";
  if (testId === "emotional-intelligence") return "/test/emotional-intelligence";
  if (testId === "communication") return "/test/communication";
  if (testId === "resilience") return "/test/resilience";
  if (testId === "creativity") return "/test/creativity";
  return `#${testId}`;
};

const CATEGORIES = [
  { id: "all", label: "All", icon: "🔬" },
  { id: "personality", label: "Personality", icon: "🧠" },
  { id: "relationships", label: "Relationships", icon: "❤️" },
  { id: "mindDark", label: "Mind & Dark Triad", icon: "🧘" },
  { id: "careerWellness", label: "Career & Wellness", icon: "🌱" },
];

export default function TestSearch({ tests }: TestSearchProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return tests.filter((test) => {
      const matchesCategory = category === "all" || test.category === category;
      const matchesQuery =
        !q ||
        test.title.toLowerCase().includes(q) ||
        test.subtitle.toLowerCase().includes(q) ||
        test.description.toLowerCase().includes(q) ||
        test.scientificBasis.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [tests, query, category]);

  return (
    <div className="w-full">
      {/* Search input */}
      <div className="relative mb-4">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tests by name, topic, or model..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-[#64748B] text-sm font-medium focus:outline-none focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/20 transition-all duration-200"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
              category === cat.id
                ? "bg-brand-purple/20 border border-brand-purple/40 text-white"
                : "bg-white/5 border border-white/10 text-[#94A3B8] hover:text-white hover:bg-white/10"
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="text-center mb-6">
        <p className="text-xs sm:text-sm text-[#94A3B8] font-medium">
          Showing <span className="text-white font-bold">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "test" : "tests"}
        </p>
      </div>

      {/* Results grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((test) => (
          <Link
            key={test.id}
                      href={getTestHref(test.id)}
            className="group block p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-purple/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="text-3xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                {test.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm sm:text-base font-extrabold text-white leading-tight group-hover:text-brand-cyan transition-colors">
                    {test.title}
                  </h4>
                  {test.isPopular && (
                    <span className="badge badge-purple text-[9px] flex-shrink-0">Popular</span>
                  )}
                  {test.isTrending && (
                    <span className="badge badge-pink text-[9px] flex-shrink-0">Trending</span>
                  )}
                </div>
                <p className="text-xs text-[#94A3B8] font-medium">{test.subtitle}</p>
              </div>
            </div>

            <p className="text-xs text-[#CBD5E1] leading-relaxed mb-4 line-clamp-2">
              {test.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold text-[#94A3B8]">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  {test.questionCount}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {test.durationMinutes} min
                </span>
              </div>

              <div className="flex items-center gap-1 text-brand-cyan text-xs font-bold">
                <span>Start</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-lg font-extrabold text-white mb-2">No tests found</h3>
          <p className="text-sm text-[#94A3B8] mb-4">
            Try adjusting your search or category filter.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="text-brand-cyan text-sm font-bold hover:text-brand-cyan-dark transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
