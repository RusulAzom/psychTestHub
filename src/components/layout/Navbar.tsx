"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { translations } from "@/data/translations";

interface NavbarProps {
  locale?: string;
  onLocaleChange?: (lang: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ locale: controlledLocale, onLocaleChange }) => {
  const isControlled = controlledLocale !== undefined;
  const [internalLang, setInternalLang] = useState("en");
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lang = isControlled ? controlledLocale : internalLang;
  const setLang = isControlled && onLocaleChange ? onLocaleChange : setInternalLang;
  const t = translations.en.nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLangChange = (newLang: string) => {
    setLang(newLang.toLowerCase());
    setIsLangOpen(false);
  };

  const categories = [
    { name: t.categories.personality, desc: "OCEAN model, traits, behaviors", href: "/test", icon: "🧠" },
    { name: t.categories.relationships, desc: "Attachment style, compatibility", href: "/test", icon: "❤️" },
    { name: t.categories.mindDark, desc: "Dark Triad, screeners, habits", href: "/test", icon: "👁️" },
    { name: t.categories.careerWellness, desc: "Anxiety, career alignment, wellness", href: "/test", icon: "💼" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#070B16]/95 backdrop-blur-lg shadow-[0_1px_20px_rgba(0,0,0,0.3)] border-b border-white/10"
          : "bg-[#070B16]/80 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo (Left) */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.3)] group-hover:shadow-[0_8px_20px_rgba(139,92,246,0.3)] group-hover:scale-105 transition-all duration-300">
            <Image
              src="/logo.jpg"
              alt="PsychTestHub Logo - Psychology and Self Discovery"
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            PsychTest<span className="text-gradient-primary">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation Links (Center) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1 text-sm lg:text-base font-semibold text-[#94A3B8]">
          <Link href="/" className="px-4 py-2 rounded-full hover:text-white hover:bg-white/10 transition-all duration-200">
            {t.home}
          </Link>

          {/* MegaMenu Trigger */}
          <div className="relative group/menu py-2">
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full hover:text-white hover:bg-white/10 transition-all duration-200 focus:outline-none">
              <span>{t.allTests}</span>
              <svg className="w-4 h-4 transition-transform duration-300 group-hover/menu:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* MegaMenu Dropdown (Desktop only) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[520px] bg-[#111827] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 p-6 opacity-0 translate-y-3 pointer-events-none group-hover/menu:opacity-100 group-hover/menu:translate-y-0 group-hover/menu:pointer-events-auto transition-all duration-300 z-50">
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#94A3B8] mb-4 px-2">
                {t.exploreByCategory}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat, idx) => (
                  <Link
                    key={idx}
                    href={cat.href}
                    className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-200 group/item text-left"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#1E1B4B] shadow-sm flex items-center justify-center text-xl border border-white/10 group-hover/item:scale-110 group-hover/item:shadow-md transition-all duration-200">
                      {cat.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-white text-sm group-hover/item:text-brand-cyan transition-colors duration-200">
                        {cat.name}
                      </div>
                      <div className="text-xs text-[#94A3B8] font-medium mt-0.5 leading-tight">
                        {cat.desc}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Featured quick link */}
              <Link
                href="/test/adhd"
                className="mt-3 flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-brand-purple/15 to-brand-cyan/10 border border-brand-purple/20 hover:border-brand-purple/40 transition-all duration-200 group/item"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1E1B4B] shadow-sm flex items-center justify-center text-xl border border-white/10 group-hover/item:scale-110 transition-all duration-200">
                  🎯
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white text-sm group-hover/item:text-brand-cyan transition-colors duration-200">
                    ADHD Test (ASRS)
                  </div>
                  <div className="text-xs text-[#94A3B8] font-medium mt-0.5 leading-tight">
                    Attention &amp; activity screener · 18 questions
                  </div>
                </div>
                <svg className="w-5 h-5 text-brand-cyan flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <Link href="/blog" className="px-4 py-2 rounded-full hover:text-white hover:bg-white/10 transition-all duration-200">
            {t.articles}
          </Link>
          <Link href="#" className="px-4 py-2 rounded-full hover:text-white hover:bg-white/10 transition-all duration-200">
            {t.about}
          </Link>
        </nav>

        {/* Right side controls (Language Switcher + CTA Button) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/10 hover:border-brand-purple/30 text-xs sm:text-sm font-bold text-[#94A3B8] hover:text-white hover:bg-white/10 transition-all duration-300 focus:outline-none"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{lang === "en" ? "EN" : lang === "es" ? "ES" : "IT"}</span>
              <svg className={`w-3 h-3 transition-transform duration-300 ${isLangOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Language Dropdown */}
            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-[#111827] rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.5)] border border-white/10 py-2 z-50 animate-scale-in origin-top-right">
                <button
                  onClick={() => handleLangChange("EN")}
                  className={`w-full text-left px-4 py-2.5 text-sm font-bold transition-colors duration-200 flex items-center justify-between ${lang === "en" ? "text-white" : "text-[#94A3B8] hover:text-white hover:bg-white/10"}`}
                >
                  <span>English (EN)</span>
                  {lang === "en" && <span className="text-brand-cyan">✓</span>}
                </button>
                <button
                  onClick={() => handleLangChange("ES")}
                  className={`w-full text-left px-4 py-2.5 text-sm font-bold transition-colors duration-200 flex items-center justify-between ${lang === "es" ? "text-white" : "text-[#94A3B8] hover:text-white hover:bg-white/10"}`}
                >
                  <span>Español</span>
                  {lang === "es" && <span className="text-brand-cyan">✓</span>}
                </button>
                <button
                  onClick={() => handleLangChange("IT")}
                  className={`w-full text-left px-4 py-2.5 text-sm font-bold transition-colors duration-200 flex items-center justify-between ${lang === "it" ? "text-white" : "text-[#94A3B8] hover:text-white hover:bg-white/10"}`}
                >
                  <span>Italiano</span>
                  {lang === "it" && <span className="text-brand-cyan">✓</span>}
                </button>
              </div>
            )}
          </div>

          {/* Desktop Only CTA */}
          <Link
            href="/test"
            className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white gradient-primary hover:shadow-lg hover:shadow-brand-purple/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            {t.takeTestNow}
          </Link>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
