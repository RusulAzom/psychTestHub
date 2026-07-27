import React from "react";
import { translations } from "@/data/translations";
import { Card } from "@/components/ui/Card";

export const Testimonials: React.FC = () => {
  const t = translations.en.testimonials;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-amber-400" : "text-gray-200"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const testCategoryColors = [
    "bg-brand-purple-light text-brand-purple border-brand-purple/10",
    "bg-brand-pink-light text-brand-pink border-brand-pink/10",
    "bg-brand-teal-light text-brand-teal border-brand-teal/10",
  ];

  return (
    <section className="w-full py-16 sm:py-20 bg-gradient-to-b from-white to-brand-purple-light/10">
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

        {/* Testimonials Grid */}
        <div className="flex overflow-x-auto md:overflow-x-visible snap-x snap-mandatory gap-6 pb-6 md:pb-0 md:grid md:grid-cols-3 scrollbar-none">
          {t.list.map((item, idx) => (
            <Card
              key={idx}
              padding="md"
              className="flex-shrink-0 w-[300px] sm:w-[360px] md:w-auto snap-center flex flex-col justify-between border border-gray-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:border-brand-purple/15 hover:shadow-[0_20px_40px_rgba(45,12,87,0.05)] transition-all duration-300 group"
            >
              {/* Top decorative quote mark */}
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl font-bold text-brand-purple/10 leading-none -mt-2 -ml-1 select-none">
                  &ldquo;
                </div>
                <div className="flex gap-0.5">{renderStars(item.rating)}</div>
              </div>

              {/* Quote */}
              <div className="flex flex-col text-left gap-4 flex-grow">
                <blockquote className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author details */}
              <div className="flex items-center gap-3.5 border-t border-gray-100 pt-4 mt-5 w-full">
                {/* Custom Avatar with gradient */}
                <div className="w-11 h-11 rounded-full gradient-purple-accent text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
                  {item.author.charAt(0)}
                </div>
                
                <div className="text-left leading-tight flex-1 min-w-0">
                  <div className="font-bold text-gray-800 text-sm">{item.author}</div>
                  <div className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-0.5">
                    {item.location}
                  </div>
                  
                  {/* Badge representing test taken */}
                  <div className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full mt-1.5 border ${testCategoryColors[idx % testCategoryColors.length]}`}>
                    Took: {item.testTaken}
                  </div>
                </div>

                {/* Arrow indicator */}
                <div className="hidden md:flex w-8 h-8 rounded-full bg-gray-50 items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop scroll indicator dots */}
        <div className="hidden md:flex items-center justify-center gap-2 mt-8">
          {t.list.map((_, idx) => (
            <div key={idx} className={`w-2 h-2 rounded-full ${idx === 0 ? "bg-brand-purple w-6" : "bg-gray-200"} transition-all duration-300`} />
          ))}
        </div>

      </div>
    </section>
  );
};
export default Testimonials;