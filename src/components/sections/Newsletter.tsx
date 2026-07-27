"use client";

import React, { useState } from "react";
import { translations } from "@/data/translations";
import { Button } from "@/components/ui/Button";

export const Newsletter: React.FC = () => {
  const t = translations.en.newsletterSec;
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1200);
  };

  return (
    <section className="w-full py-16 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Gradient Box */}
        <div className="gradient-purple-teal rounded-[32px] px-6 py-12 sm:p-16 text-center text-white relative overflow-hidden shadow-[0_20px_50px_rgba(45,12,87,0.15)] flex flex-col items-center gap-6 z-10">
          
          {/* Background overlay circles for aesthetics */}
          <div className="absolute top-0 right-0 -z-10 w-96 h-96 rounded-full bg-white/5 filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 rounded-full bg-black/5 filter blur-3xl pointer-events-none" />

          {/* Heading Icon */}
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner border border-white/10">
            ✉️
          </div>

          {/* Text content */}
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-white/80 font-medium leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Subscription Form */}
          {status === "success" ? (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-4 rounded-full text-sm font-bold animate-in fade-in zoom-in-95 duration-350">
              🎉 Subscription successful! Thank you for joining our community.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder={t.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === "loading"}
                className="flex-grow px-6 py-3.5 rounded-full bg-white text-gray-800 font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-teal text-sm sm:text-base disabled:opacity-65"
              />
              <Button
                type="submit"
                variant="primary"
                disabled={status === "loading"}
                className="bg-brand-purple hover:bg-brand-purple-dark text-white rounded-full px-8 py-3.5 shadow-md flex-shrink-0"
              >
                {status === "loading" ? "Subscribing..." : t.btn}
              </Button>
            </form>
          )}

          {/* GDPR text */}
          <div className="text-[11px] text-white/60 font-semibold mt-1">
            🔒 {t.privacy}
          </div>

        </div>

      </div>
    </section>
  );
};
export default Newsletter;
