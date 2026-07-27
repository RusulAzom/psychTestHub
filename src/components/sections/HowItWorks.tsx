import React from "react";
import { translations } from "@/data/translations";
import { Card } from "@/components/ui/Card";

export const HowItWorks: React.FC = () => {
  const t = translations.en.howItWorks;

  const stepNumberColors = [
    "gradient-teal-cyan",
    "gradient-purple-accent",
    "gradient-pink-warm",
  ];

  const stepIconColors = [
    "text-brand-teal bg-brand-teal-light",
    "text-brand-purple bg-brand-purple-light",
    "text-brand-pink bg-brand-pink-light",
  ];

  return (
    <section className="w-full py-16 sm:py-20 bg-gradient-to-b from-brand-purple-light/20 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-teal-light/30 filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-purple tracking-tight">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-brand-teal/20 via-brand-purple/20 to-brand-pink/20 -translate-y-8 z-0 pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative z-10">
            {t.steps.map((step, idx) => (
              <Card
                key={idx}
                padding="lg"
                className="flex flex-col items-center text-center bg-white border border-gray-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] relative group hover:shadow-[0_20px_50px_rgba(45,12,87,0.06)] hover:border-brand-purple/10 transition-all duration-500"
              >
                {/* Step Circle with gradient */}
                <div className={`w-16 h-16 rounded-full ${stepNumberColors[idx]} text-white flex items-center justify-center font-extrabold text-xl shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-500 -translate-y-2`}>
                  <span className="step-number">{step.num}</span>
                </div>

                {/* Step Content */}
                <div className="mt-6 flex flex-col gap-3">
                  <h3 className="text-lg sm:text-xl font-extrabold text-brand-purple leading-tight group-hover:text-brand-purple-accent transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Step icon indicator */}
                <div className={`w-10 h-10 rounded-xl ${stepIconColors[idx]} flex items-center justify-center text-lg mt-6 group-hover:scale-110 transition-transform duration-300`}>
                  {idx === 0 ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : idx === 1 ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  )}
                </div>

                {/* Desktop Small Arrow indicator */}
                {idx < 2 && (
                  <div className="hidden md:flex absolute top-10 -right-6 lg:-right-7 w-8 h-8 rounded-full bg-white border border-gray-100 items-center justify-center shadow-sm translate-y-0 text-sm font-bold text-gray-300 group-hover:text-brand-teal group-hover:border-brand-teal/30 transition-all duration-300 translate-x-0 z-20">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                )}
              </Card>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
export default HowItWorks;