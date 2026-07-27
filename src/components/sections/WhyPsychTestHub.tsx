import React from "react";
import { translations } from "@/data/translations";
import { Card } from "@/components/ui/Card";

export const WhyPsychTestHub: React.FC = () => {
  const t = translations.en.whyUs;

  const features = [
    {
      icon: "🔬",
      gradient: "gradient-card-personality",
      iconBg: "bg-brand-purple/10 text-brand-purple",
      borderColor: "border-brand-purple/20",
    },
    {
      icon: "🔒",
      gradient: "gradient-card-relationships",
      iconBg: "bg-brand-pink/10 text-brand-pink",
      borderColor: "border-brand-pink/20",
    },
    {
      icon: "⚡",
      gradient: "gradient-card-wellness",
      iconBg: "bg-brand-teal/10 text-brand-teal",
      borderColor: "border-brand-teal/20",
    },
  ];

  return (
    <section className="w-full py-16 sm:py-20 bg-[#0F172A]">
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

        {/* 3-Column / 1-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.points.map((point, idx) => (
            <Card
              key={idx}
              padding="lg"
              className={`card-dark text-left transition-all duration-300 group relative overflow-hidden rounded-[24px]`}
            >
              {/* Top colored accent */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 ${features[idx].gradient}`} />
              
              {/* Feature Icon with colored background */}
              <div className={`w-14 h-14 rounded-2xl ${features[idx].iconBg} flex items-center justify-center text-2xl border border-white/10 group-hover:scale-110 transition-transform duration-300`}>
                {features[idx].icon}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-extrabold text-white mt-6 leading-snug">
                {point.title}
              </h3>
              <p className="text-sm sm:text-base text-[#94A3B8] font-medium leading-relaxed mt-3">
                {point.desc}
              </p>

              {/* Bottom indicator */}
              <div className={`mt-6 pt-4 border-t border-white/10 flex items-center gap-1.5 text-xs font-bold text-[#94A3B8] group-hover:text-brand-purple transition-all duration-300`}>
                <span>Learn more</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
export default WhyPsychTestHub;