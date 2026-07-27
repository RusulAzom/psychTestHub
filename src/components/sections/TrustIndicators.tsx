import React from "react";
import { translations } from "@/data/translations";

export const TrustIndicators: React.FC = () => {
  const t = translations.en.trust;

  const references = [
    { name: "Goldberg IPIP (1999)", label: "Big Five Scale" },
    { name: "Fraley ECR-R (2000)", label: "Attachment Theory" },
    { name: "Jones & Paulhus SD3 (2014)", label: "Dark Triad Scale" },
    { name: "Spitzer GAD-7 (2006)", label: "Clinical Screener" },
  ];

  return (
    <section className="w-full bg-[#0F172A] border-y border-white/10 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-8">
        
        {/* Text Area */}
        <div className="flex flex-col gap-1.5 max-w-md text-left">
          <h2 className="text-xs font-bold text-[#94A3B8] uppercase tracking-[0.15em]">
            {t.title}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-[#CBD5E1] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* References Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:flex md:items-center md:gap-4">
          {references.map((ref, idx) => (
            <div
              key={idx}
              className="bg-white/5 px-4 py-3 rounded-2xl border border-white/10 flex flex-col items-center md:items-start text-center md:text-left shadow-sm hover:border-brand-purple/30 hover:shadow-[0_10px_25px_rgba(139,92,246,0.1)] transition-all duration-300 group cursor-default"
            >
              <span className="text-[10px] font-bold text-brand-purple group-hover:text-brand-cyan-dark transition-colors uppercase tracking-wider">
                {ref.label}
              </span>
              <span className="text-[11px] font-bold text-white mt-0.5">
                {ref.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default TrustIndicators;