import React from "react";
import { translations } from "@/data/translations";
import { Card } from "@/components/ui/Card";

export const Categories: React.FC = () => {
  const t = translations.en.categoriesSec;

  const items = [
    {
      title: t.items.personality.title,
      desc: t.items.personality.desc,
      icon: "🧠",
      gradient: "gradient-card-personality",
      iconBg: "bg-brand-purple/10",
      borderHover: "hover:border-brand-purple/30",
      textColor: "text-brand-purple",
      linkColor: "text-brand-purple",
    },
    {
      title: t.items.relationships.title,
      desc: t.items.relationships.desc,
      icon: "❤️",
      gradient: "gradient-card-relationships",
      iconBg: "bg-brand-pink/10",
      borderHover: "hover:border-brand-pink/30",
      textColor: "text-brand-pink",
      linkColor: "text-brand-pink",
    },
    {
      title: t.items.mindDark.title,
      desc: t.items.mindDark.desc,
      icon: "👁️",
      gradient: "gradient-card-dark",
      iconBg: "bg-brand-orange/10",
      borderHover: "hover:border-brand-orange/30",
      textColor: "text-brand-orange",
      linkColor: "text-brand-orange",
    },
    {
      title: t.items.careerWellness.title,
      desc: t.items.careerWellness.desc,
      icon: "💼",
      gradient: "gradient-card-wellness",
      iconBg: "bg-brand-teal/10",
      borderHover: "hover:border-brand-teal/30",
      textColor: "text-brand-teal",
      linkColor: "text-brand-teal",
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

        {/* Grid of Categories (2x2 on tablet/desktop, 1 col on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {items.map((item, idx) => (
            <Card
              key={idx}
              hoverable
              padding="lg"
              className={`card-dark flex flex-col text-left cursor-pointer transition-all duration-300 group relative overflow-hidden rounded-[24px]`}
            >
              {/* Decorative gradient blob */}
              <div className="absolute -top-10 -right-10 w-32 h-auto rounded-full bg-white/5 filter blur-2xl pointer-events-none" />
              
              {/* Category Icon */}
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm">
                <span className="text-3xl">{item.icon}</span>
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-6 leading-tight">
                {item.title}
              </h3>
              <p className="text-sm text-[#CBD5E1] font-medium leading-relaxed mt-3 flex-grow">
                {item.desc}
              </p>

              {/* Explore Link */}
              <div className={`mt-6 flex items-center gap-1.5 text-xs font-bold ${item.linkColor} group-hover:gap-2.5 transition-all duration-300`}>
                <span>Browse Tests</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
export default Categories;