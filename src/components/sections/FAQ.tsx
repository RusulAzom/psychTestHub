import React from "react";
import { translations } from "@/data/translations";
import { Accordion } from "@/components/ui/Accordion";

export const FAQ: React.FC = () => {
  const t = translations.en.faqSec;

  return (
    <section className="w-full py-16 sm:py-20 bg-gradient-to-b from-brand-purple-light/10 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Content */}
        <div className="text-center mb-12 sm:mb-16 flex flex-col gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-purple tracking-tight">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* FAQ Accordion Component with decorative element */}
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-brand-teal-light/40 filter blur-2xl pointer-events-none" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-brand-purple-light/30 filter blur-3xl pointer-events-none" />
          <Accordion items={t.questions} />
        </div>

      </div>
    </section>
  );
};
export default FAQ;