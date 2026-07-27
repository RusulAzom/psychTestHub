import React from "react";
import { translations } from "@/data/translations";
import { psychologyTests } from "@/data/tests";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const FeaturedTests: React.FC = () => {
  const t = translations.en.featuredTests;

  // Color mapping based on test category - matching mockup
  const getCategoryStyle = (category: string) => {
    switch (category) {
      case "personality":
        return {
          badgeBg: "bg-brand-purple-light text-brand-purple border-brand-purple/10",
          gradient: "gradient-card-personality",
          iconBg: "bg-brand-purple/10 text-brand-purple",
          icon: "🧠",
        };
      case "relationships":
        return {
          badgeBg: "bg-brand-pink-light text-brand-pink border-brand-pink/10",
          gradient: "gradient-card-relationships",
          iconBg: "bg-brand-pink/10 text-brand-pink",
          icon: "❤️",
        };
      case "mindDark":
        return {
          badgeBg: "bg-brand-orange-light text-brand-orange border-brand-orange/10",
          gradient: "gradient-card-dark",
          iconBg: "bg-brand-orange/10 text-brand-orange",
          icon: "👁️",
        };
      default:
        return {
          badgeBg: "bg-brand-teal-light text-brand-teal border-brand-teal/10",
          gradient: "gradient-card-wellness",
          iconBg: "bg-brand-teal/10 text-brand-teal",
          icon: "🔬",
        };
    }
  };

  return (
    <section id="featured-tests" className="w-full py-16 sm:py-20 bg-gradient-to-b from-white via-white to-brand-purple-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 flex flex-col gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-purple tracking-tight">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Grid of Test Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {psychologyTests.filter(test => test.id !== "anxiety-gad7").map((test) => {
            const style = getCategoryStyle(test.category);
            return (
              <Card
                key={test.id}
                hoverable
                padding="lg"
                className="flex flex-col h-full border border-gray-100 relative group/card overflow-hidden"
              >
                {/* Top gradient accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${style.gradient}`} />
                
                {/* Category & Badge Row */}
                <div className="flex items-center justify-between w-full mb-5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${style.badgeBg}`}>
                    <span>{style.icon}</span>
                    <span className="uppercase tracking-wider">{test.subtitle}</span>
                  </span>

                  {test.isPopular && (
                    <span className="text-[10px] font-bold text-white bg-brand-purple px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      Popular
                    </span>
                  )}
                  {test.isTrending && (
                    <span className="text-[10px] font-bold text-white gradient-pink-warm px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      Viral
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <div className="flex flex-col text-left gap-3 flex-grow">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-brand-purple leading-tight group-hover/card:text-brand-purple-accent transition-colors duration-200">
                    {test.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
                    {test.description}
                  </p>
                </div>

                {/* Metrics (Questions & Time) */}
                <div className="flex items-center gap-5 border-t border-gray-100 pt-5 mt-6 w-full">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                    <div className="w-7 h-7 rounded-lg bg-brand-purple-light flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <span>{test.questionCount} {t.questions}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                    <div className="w-7 h-7 rounded-lg bg-brand-teal-light flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span>{test.durationMinutes} {t.minutes}</span>
                  </div>
                </div>

                {/* CTA Button Wrapper */}
                <div className="w-full mt-6">
                  <Button
                    variant="secondary"
                    className="w-full group-hover/card:text-white group-hover/card:gradient-teal-cyan group-hover/card:border-transparent group-hover/card:shadow-lg group-hover/card:shadow-brand-teal/20 transition-all duration-300"
                  >
                    {t.takeTest}
                    <svg className="w-4 h-4 ml-2 transition-transform duration-200 group-hover/card:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default FeaturedTests;