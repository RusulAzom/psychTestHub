"use client";

import React from "react";
import Image from "next/image";
import { translations } from "@/data/translations";
import { Button } from "@/components/ui/Button";

export const Hero: React.FC = () => {
  const t = translations.en.hero;

  const scrollToTests = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("featured-tests");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-purple-light/30 to-white pt-4 pb-12 sm:pb-16 md:py-20 lg:py-28">
      {/* Background soft purple accent blur - enhanced for depth */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] rounded-full bg-brand-purple-light filter blur-[100px] opacity-60 -mr-40 -mt-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] rounded-full bg-brand-teal-light filter blur-[120px] opacity-40 -ml-40 -mb-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -z-10 w-[300px] h-[300px] rounded-full bg-brand-pink-light filter blur-[80px] opacity-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
          
          {/* Hero Visual Image: Stacks on TOP on mobile, RIGHT on desktop */}
          <div className="col-span-1 md:col-span-5 md:order-2 w-full flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-none aspect-square rounded-[32px] overflow-hidden shadow-[0_25px_60px_rgba(45,12,87,0.1)] border border-gray-100/80">
              <Image
                src="/hero-cover.png"
                alt="PsychTestHub - Profile silhouette with glowing neural network brain"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              {/* Floating Badge on Visual */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto glass px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-lg shadow-brand-purple/5">
                <div className="w-8 h-8 rounded-full gradient-teal-cyan flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-800 leading-tight">Start instantly.</span>
                  <span className="text-[10px] font-semibold text-gray-400 leading-tight">No signup, no emails.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Content: Stacks UNDER visual on mobile, LEFT on desktop */}
          <div className="col-span-1 md:col-span-7 md:order-1 flex flex-col items-start text-left gap-5 md:pr-4 lg:pr-8">
            
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-2.5 bg-white border border-brand-purple/10 px-4 py-2 rounded-full shadow-sm animate-fade-in">
              {/* Simulated avatar group with overlapping circles */}
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">M</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">S</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">A</div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white shadow-sm">K</div>
              </div>
              <span className="text-xs sm:text-sm font-bold text-brand-purple">
                <span className="text-brand-teal">500K+</span> {t.badge}
              </span>
            </div>

            {/* Title - Enhanced typography hierarchy */}
            <div className="flex flex-col gap-2">
              <h1 className="text-[2.5rem] sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-brand-purple leading-[1.1]">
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
            <p className="text-base sm:text-lg lg:text-xl text-gray-500 font-medium leading-relaxed max-w-xl">
              {t.subtitle}
            </p>

            {/* CTA Button */}
            <Button
              onClick={scrollToTests}
              variant="primary"
              size="lg"
              icon="lightning"
              className="w-full sm:w-auto shadow-lg shadow-brand-teal/15 hover:shadow-xl hover:shadow-brand-teal/25"
            >
              {t.cta}
            </Button>

            {/* Core Badges Row - Enhanced with icons matching mockup */}
            <div className="grid grid-cols-3 gap-4 w-full border-t border-gray-100 pt-6 mt-2">
              <div className="flex flex-col items-start gap-2 p-2.5 rounded-2xl hover:bg-brand-purple-light/30 transition-colors duration-200">
                <div className="w-8 h-8 rounded-xl bg-brand-teal-light flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">{t.features.free}</span>
                <span className="text-[10px] text-gray-400 font-medium leading-tight">No paywalls, ever</span>
              </div>
              <div className="flex flex-col items-start gap-2 p-2.5 rounded-2xl hover:bg-brand-purple-light/30 transition-colors duration-200">
                <div className="w-8 h-8 rounded-xl bg-brand-purple-light flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">{t.features.scientific}</span>
                <span className="text-[10px] text-gray-400 font-medium leading-tight">Gold-standard models</span>
              </div>
              <div className="flex flex-col items-start gap-2 p-2.5 rounded-2xl hover:bg-brand-purple-light/30 transition-colors duration-200">
                <div className="w-8 h-8 rounded-xl bg-brand-orange-light flex items-center justify-center">
                  <svg className="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">{t.features.instant}</span>
                <span className="text-[10px] text-gray-400 font-medium leading-tight">No signup required</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
export default Hero;