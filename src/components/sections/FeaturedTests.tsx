import React from "react";
import { translations } from "@/data/translations";
import { psychologyTests } from "@/data/tests";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

export const FeaturedTests: React.FC = () => {
  const t = translations.en.featuredTests;

  // Organize 15 tests into 3 categories with 5 tests each
  const categories = [
    {
      title: "🧠 Personality & Intelligence",
      icon: "🧠",
      color: "badge-purple",
      testIds: ["big-five", "personality-type", "emotional-intelligence", "iq", "creativity"],
    },
    {
      title: "❤️ Relationships & Self",
      icon: "❤️",
      color: "badge-pink",
      testIds: ["attachment-style", "love-language", "communication", "self-esteem", "resilience"],
    },
    {
      title: "🌱 Mental Health & Performance",
      icon: "🌱",
      color: "badge-cyan",
      testIds: ["dark-triad", "adhd", "depression", "stress", "career"],
    },
  ];

  const getTest = (id: string) => psychologyTests.find((t) => t.id === id)!;

  return (
    <section id="featured-tests" className="w-full py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 flex flex-col gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] font-medium leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 3-Column Category Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category) => (
            <Card
              key={category.title}
              hoverable
              padding="none"
              className="card-dark overflow-hidden"
            >
              {/* Category Header */}
              <div className="px-6 py-5 border-b border-white/10">
                <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <span className="text-2xl">{category.icon}</span>
                  {category.title.replace(/^[^\s]+\s/, "")}
                </h3>
              </div>

              {/* Test List */}
              <div className="divide-y divide-white/5">
                {category.testIds.map((testId) => {
                  const test = getTest(testId);
                  return (
                    <Link
                      key={test.id}
                      href={test.id === "big-five" ? "/test/big-five" : test.id === "adhd" ? "/test/adhd" : test.id === "attachment-style" ? "/test/attachment-style" : test.id === "anxiety-gad7" ? "/test/anxiety-gad7" : test.id === "love-language" ? "/test/love-language" : test.id === "dark-triad" ? "/test/dark-triad" : test.id === "depression" ? "/test/depression" : test.id === "stress" ? "/test/stress" : test.id === "iq" ? "/test/iq" : test.id === "career" ? "/test/career" : test.id === "self-esteem" ? "/test/self-esteem" : test.id === "emotional-intelligence" ? "/test/emotional-intelligence" : test.id === "communication" ? "/test/communication" : test.id === "resilience" ? "/test/resilience" : test.id === "creativity" ? "/test/creativity" : `#${test.slug}`}
                      className="group block px-5 py-4 hover:bg-white/5 transition-all duration-200"
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className="text-2xl flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                          {test.icon}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm sm:text-base font-bold text-white leading-tight mb-1 group-hover:text-brand-purple transition-colors">
                            {test.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#94A3B8] font-medium leading-relaxed line-clamp-2 mb-2">
                            {test.description}
                          </p>
                          <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold text-[#94A3B8]">
                            <span className="flex items-center gap-1">
                              <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                              </svg>
                              {test.questionCount} {t.questions}
                            </span>
                            <span className="flex items-center gap-1">
                              <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {test.durationMinutes} {t.minutes}
                            </span>
                          </div>
                        </div>

                        {/* Action Arrow */}
                        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-purple/30 group-hover:translate-x-1 transition-all duration-300">
                          <svg className="w-4 h-4 text-brand-cyan group-hover:text-brand-purple" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
export default FeaturedTests;