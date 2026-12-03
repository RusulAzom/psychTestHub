"use client";

import React from "react";
import { translations } from "@/data/translations";
import { psychologyTests } from "@/data/tests";
import { Button } from "@/components/ui/Button";

export const Hero: React.FC = () => {
  const t = translations.en.hero;

  const scrollToTests = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = "/test";
  };

  const goToAdhd = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = "/test";
  };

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

  const featuredTest = psychologyTests[0]; // Big Five
  const popularTests = psychologyTests.slice(1, 8); // Next 7 tests

  return (
    <section className="relative overflow-hidden -mt-px pt-4 pb-10 sm:pt-5 sm:pb-12 md:pt-8 md:pb-10 lg:pt-10 lg:pb-12">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-4 sm:gap-5">
            
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/10 px-4 py-2 rounded-full shadow-sm animate-fade-in backdrop-blur-sm">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">M</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">S</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">A</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">K</div>
              </div>
              <span className="text-xs sm:text-sm font-bold text-brand-purple">
                <span className="text-brand-purple">500K+</span> {t.badge}
              </span>
            </div>

            {/* Title */}
            <div className="flex flex-col gap-2">
              <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.1]">
                {t.title.split(" ").map((word, i, arr) => 
                  i === arr.length - 2 ? (
                    <React.Fragment key={i}>
                      <span className="text-gradient-purple">{word} </span>
                    </React.Fragment>
                  ) : i === arr.length - 1 ? (
                    <span key={i} className="text-gradient-teal">{word}</span>
                  ) : (
                    <React.Fragment key={i}>{word} </React.Fragment>
                  )
                )}
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg mb-5 lg:text-xl text-[#94A3B8] font-medium leading-relaxed">
              {t.subtitle}
            </p>

            {/* CTA Button */}
            <Button
              onClick={goToAdhd}
              variant="primary"
              size="lg"
              icon="lightning"
              className="w-full sm:w-auto shadow-lg shadow-brand-purple/25 hover:shadow-xl hover:shadow-brand-purple/40"
            >
              {t.cta}
            </Button>

            {/* ########Core Badges Row########### */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 w-full pt-6 sm:pt-8">
              {/* text icon 1 */}
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{t.features.free}</span>
                  <span className="text-[10px] text-[#94A3B8] font-medium leading-tight">No paywalls, ever</span>
                </div>
              </div>
              {/* text icon 2 */}
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{t.features.scientific}</span>
                  <span className="text-[10px] text-[#94A3B8] font-medium leading-tight">Gold-standard models</span>
                </div>
              </div>
              {/* text icon 3 */}
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">{t.features.instant}</span>
                  <span className="text-[10px] text-[#94A3B8] font-medium leading-tight">No signup required</span>
                </div>
              </div>
            </div>

          </div>

          {/* ========Right Content - Desktop: Featured Preview Card, Mobile: Compact Cards====== */}
          <div className="lg:col-span-5 flex flex-col gap-4">

            {/* Desktop: Featured Test Preview Card */}
            <div className="hidden lg:block card-dark p-6 relative overflow-hidden group hover:border-brand-purple/30 transition-all duration-300">
              {/* Top gradient accent */}
              <div className="absolute top-0 left-0 right-0" />

              {/* Card Content */}
              <div className="flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{featuredTest.icon || "🧠"}</span>
                    <div>
                      <h3 className="text-2xl font-extrabold text-white leading-tight">
                        {featuredTest.title}
                      </h3>
                       <div className="flex items-center gap-1 mt-1">
                         <div className="flex gap-0.5">
                           {[1,2,3,4,5].map((star) => (
                             <svg key={star} className="w-3.5 h-3.5 text-brand-purple" fill="currentColor" viewBox="0 0 20 20">
                               <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                             </svg>
                           ))}
                         </div>
                         <span className="text-[10px] font-bold text-brand-purple ml-1">Most Popular</span>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-[#CBD5E1] font-medium leading-relaxed">
                  {featuredTest.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-xs font-bold text-[#94A3B8]">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{featuredTest.durationMinutes} min</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span>{featuredTest.questionCount} Questions</span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  onClick={scrollToTests}
                  variant="primary"
                  size="md"
                  className="w-full mt-2"
                >
                  Start Free Test
                </Button>
              </div>

              {/* Popular Tests Chips */}
              <div className="mt-6 pt-5">
                <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider mb-3">
                  Popular Tests
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularTests.map((test) => (
                    <a
                      key={test.id}
                      href={getTestHref(test.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-brand-purple/30 hover:bg-white/10 transition-all duration-200 text-xs font-bold text-[#CBD5E1] hover:text-white"
                    >
                        <span>{test.icon || "📝"}</span>
                        <span>{test.title.replace(" Test", "").replace(" Assessment", "")}</span>
                      </a>
                    ))}
                </div>
              </div>
            </div>

            {/* ###########Mobile: Compact Test Cards ##########*/}
            <div className="lg:hidden flex flex-col gap-3">
              {/* Featured Test Card */}
              <div className="card-dark p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0" />
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{featuredTest.icon || "🧠"}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-extrabold text-white leading-tight">
                      {featuredTest.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-xs font-bold text-[#94A3B8]">
                      <span>{featuredTest.durationMinutes} min</span>
                      <span>•</span>
                      <span>{featuredTest.questionCount} Questions</span>
                    </div>
                  </div>
                  <Button
                    onClick={scrollToTests}
                    variant="primary"
                    size="sm"
                    className="flex-shrink-0"
                  >
                    Start →
                  </Button>
                </div>
              </div>

              {/* Quick Test Cards */}
              {popularTests.slice(0, 5).map((test) => (
                <a
                  key={test.id}
                  href={getTestHref(test.id)}
                  className="card-dark p-4 flex items-center gap-3 hover:border-brand-purple/30 transition-all duration-200 cursor-pointer"
                >
                  <span className="text-2xl">{test.icon || "📝"}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-white">
                      {test.title.replace(" Test", "").replace(" Assessment", "")}
                    </h3>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      {test.durationMinutes} min
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-brand-purple flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;