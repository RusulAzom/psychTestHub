"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PsychologyModal from "@/components/test-engine/PsychologyModal";

type LocaleState = "en" | "es" | "it";

export default function BigFiveTestPage() {
  const [locale, setLocale] = useState<LocaleState>("en");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: string) => {
    const translations: Record<string, Record<LocaleState, string>> = {
      title: { en: "Big Five Personality Test", es: "Test de Personalidad Big Five", it: "Test della Personalità Big Five" },
      subtitle: { en: "OCEAN Model · IPIP-50", es: "Modelo OCEAN · IPIP-50", it: "Modello OCEAN · IPIP-50" },
      description: {
        en: "Discover your personality across five key dimensions: Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism.",
        es: "Descubre tu personalidad en cinco dimensiones clave: Apertura, Responsabilidad, Extraversión, Amabilidad y Neuroticismo.",
        it: "Scopri la tua personalità in cinque dimensioni chiave: Apertura, Coscienziosità, Estroversione, Amicalità e Nevroticismo.",
      },
      start: { en: "Start Test Now", es: "Comenzar el test ahora", it: "Inizia il test ora" },
      badge: { en: "Most Popular", es: "Más popular", it: "Più popolare" },
      duration: { en: "8-10 minutes", es: "8-10 minutos", it: "8-10 minuti" },
      questions: { en: "50 Questions", es: "50 Preguntas", it: "50 Domande" },
      basedOn: { en: "Based on Goldberg (1999)", es: "Basado en Goldberg (1999)", it: "Basato su Goldberg (1999)" },
      whatDiscover: {
        en: "What You'll Discover",
        es: "Lo que descubrirás",
        it: "Cosa scoprirai",
      },
      discOpenness: {
        en: "Your creativity, curiosity, and preference for novelty.",
        es: "Tu creatividad, curiosidad y preferencia por la novedad.",
        it: "La tua creatività, curiosità e preferenza per la novità.",
      },
      discConscientiousness: {
        en: "Your organization, discipline, and goal-directed behavior.",
        es: "Tu organización, disciplina y comportamiento orientado a metas.",
        it: "La tua organizzazione, disciplina e comportamento orientato agli obiettivi.",
      },
      discExtraversion: {
        en: "Your sociability, assertiveness, and emotional expressiveness.",
        es: "Tu sociabilidad, asertividad y expresividad emocional.",
        it: "La tua socievolezza, assertività ed espressività emotiva.",
      },
      discAgreeableness: {
        en: "Your cooperation, trust, and concern for others.",
        es: "Tu cooperación, confianza y preocupación por los demás.",
        it: "La tua cooperazione, fiducia e preoccupazione per gli altri.",
      },
      discNeuroticism: {
        en: "Your emotional stability, anxiety levels, and mood patterns.",
        es: "Tu estabilidad emocional, niveles de ansiedad y patrones de ánimo.",
        it: "La tua stabilità emotiva, livelli d'ansia e pattern d'umore.",
      },
      aboutTest: { en: "About This Test", es: "Sobre este test", it: "Informazioni su questo test" },
      aboutDesc: {
        en: "The Big Five personality test, also known as the OCEAN model, is one of the most widely accepted scientific models for describing personality. Developed by Lewis Goldberg in 1999, this IPIP-50 version uses 50 items to provide a reliable snapshot of your core personality traits.",
        es: "El test de personalidad Big Five, también conocido como modelo OCEAN, es uno de los modelos científicos más aceptados para describir la personalidad. Desarrollado por Lewis Goldberg en 1999, esta versión IPIP-50 utiliza 50 ítems para ofrecer una imagen confiable de tus rasgos centrales de personalidad.",
        it: "Il test di personalità Big Five, noto anche come modello OCEAN, è uno dei modelli scientifici più accettati per descrivere la personalità. Sviluppato da Lewis Goldberg nel 1999, questa versione IPIP-50 utilizza 50 item per fornire un profilo affidabile dei tuoi tratti centrali.",
      },
      instantResults: {
        en: "Instant Results",
        es: "Resultados instantáneos",
        it: "Risultati istantanei",
      },
      instantDesc: {
        en: "Get your personalized OCEAN profile with radar chart and actionable insights immediately after completion.",
        es: "Obtén tu perfil OCEAN personalizado con gráfico radar e información útil inmediatamente después de completar el test.",
        it: "Ottieni il tuo profilo OCEAN personalizzato con grafico radar e consigli pratici subito dopo il completamento.",
      },
    };

    return translations[key]?.[locale] || key;
  };

  const features = [
    { icon: "🧠", color: "text-brand-purple", title: t("discOpenness") },
    { icon: "⭐", color: "text-brand-amber", title: t("discConscientiousness") },
    { icon: "❤️", color: "text-brand-pink", title: t("discExtraversion") },
    { icon: "🤝", color: "text-brand-cyan", title: t("discAgreeableness") },
    { icon: "🧘", color: "text-brand-green", title: t("discNeuroticism") },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar locale={locale.toUpperCase()} onLocaleChange={(l) => setLocale(l as "en" | "es" | "it")} />

      <main className="flex-grow flex flex-col">
        {/* Hero / Opening Preview */}
        <section className="relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-brand-purple/20 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 text-center relative z-10">
            {/* Badge */}
            <span className="badge badge-purple mb-6 inline-flex">{t("badge")}</span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-[1.1] tracking-tight">
              {t("title")}
            </h1>

            <p className="text-lg sm:text-xl text-brand-cyan font-bold mb-4 tracking-wide">
              {t("subtitle")}
            </p>

            <p className="text-[#CBD5E1] text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
              {t("description")}
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="glass-card px-5 py-3 flex items-center gap-2.5">
                <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs sm:text-sm font-bold text-white">{t("duration")}</span>
              </div>
              <div className="glass-card px-5 py-3 flex items-center gap-2.5">
                <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
                <span className="text-xs sm:text-sm font-bold text-white">{t("questions")}</span>
              </div>
              <div className="glass-card px-5 py-3 flex items-center gap-2.5">
                <svg className="w-5 h-5 text-brand-green" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs sm:text-sm font-bold text-white">100% Free</span>
              </div>
            </div>

            {/* CTA */}
            <Button variant="primary" size="lg" onClick={() => setIsModalOpen(true)} className="px-12">
              {t("start")}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            </Button>
          </div>
        </section>

        {/* What You'll Discover */}
        <section className="py-12 sm:py-16 bg-[#0B1220]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-10">
              {t("whatDiscover")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, idx) => (
                <div key={idx} className="glass-card p-5 sm:p-6 text-left card-glow">
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <p className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-relaxed">{feature.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About This Test */}
        <section className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-8">
              {t("aboutTest")}
            </h2>
            <div className="glass-card p-6 sm:p-8">
              <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed mb-6">{t("aboutDesc")}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="badge badge-purple">Research-based</span>
                <span className="badge badge-cyan">IPIP-50</span>
                <span className="badge badge-green">Instant Results</span>
              </div>

              {/* Instant Results Preview */}
              <div className="bg-white/5 rounded-2xl p-5 sm:p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 013 15.375v-2.25zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V15m-9-5.625h2.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125v-2.25z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base mb-1">{t("instantResults")}</h3>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{t("instantDesc")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />

      {/* Test Modal */}
      <PsychologyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        locale={locale}
      />
    </div>
  );
}
