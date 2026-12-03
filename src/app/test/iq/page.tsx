"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PsychologyModal, { EngineConfig } from "@/components/test-engine/PsychologyModal";
import { TestDefinition } from "@/lib/scoring";
import iqData from "@/data/test-definitions/iq-cognitive.json";

type LocaleState = "en" | "es" | "it";

const IQ_TEST = iqData.IQ_COGNITIVE as unknown as TestDefinition;

const IQ_CONFIG: EngineConfig = {
  storageKey: "iq_progress_",
  likertOptions: [
    { value: 1, emoji: "😵", labelEN: "Very hard", labelES: "Muy difícil", labelIT: "Molto difficile", color: "bg-rose-500/10 border-rose-500/40 text-rose-300 hover:border-rose-400 hover:bg-rose-500/20" },
    { value: 2, emoji: "😕", labelEN: "Hard", labelES: "Difícil", labelIT: "Difficile", color: "bg-orange-500/10 border-orange-500/40 text-orange-300 hover:border-orange-400 hover:bg-orange-500/20" },
    { value: 3, emoji: "🤔", labelEN: "Moderate", labelES: "Moderado", labelIT: "Moderato", color: "bg-amber-500/10 border-amber-500/40 text-amber-300 hover:border-amber-400 hover:bg-amber-500/20" },
    { value: 4, emoji: "🙂", labelEN: "Easy", labelES: "Fácil", labelIT: "Facile", color: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20" },
    { value: 5, emoji: "🤩", labelEN: "Very easy", labelES: "Muy fácil", labelIT: "Molto facile", color: "bg-teal-500/10 border-teal-500/40 text-teal-300 hover:border-teal-400 hover:bg-teal-500/20" },
  ],
  traitLabels: {
    NUM: { en: "Numerical", es: "Numérico", it: "Numerico" },
    VER: { en: "Verbal", es: "Verbal", it: "Verbale" },
    LOG: { en: "Logical", es: "Lógico", it: "Logico" },
  },
  traitColors: { NUM: "#06B6D4", VER: "#8B5CF6", LOG: "#10B981" },
  recommendations: {
    NUM: {
      en: "Your numerical reasoning is strong. Keep sharp with puzzles, mental math, and data-based problems.",
      es: "Tu razonamiento numérico es fuerte. Mantente agudo con acertijos, cálculo mental y problemas de datos.",
      it: "Il tuo ragionamento numerico è forte. Mantieniti acuto con puzzle, calcolo mentale e problemi di dati.",
    },
    VER: {
      en: "Your verbal reasoning is strong. Read widely and practice analogies to keep building vocabulary and comprehension.",
      es: "Tu razonamiento verbal es fuerte. Lee ampliamente y practica analogías para seguir ampliando vocabulario y comprensión.",
      it: "Il tuo ragionamento verbale è forte. Leggi ampiamente e fai analogie per continuare ad ampliare vocabolario e comprensione.",
    },
    LOG: {
      en: "Your logical reasoning is strong. Play strategy games and solve pattern puzzles to stay sharp.",
      es: "Tu razonamiento lógico es fuerte. Juega juegos de estrategia y resuelve acertijos de patrones.",
      it: "Il tuo ragionamento logico è forte. Gioca giochi di strategia e risolvi puzzle di schemi.",
    },
  },
  introTitle: "IQ Test",
  introSubtitle: "Cognitive Ability",
  introMeta: "20 questions · ~12 minutes",
  introDescription: "Quick cognitive assessment covering logic, pattern recognition, and arithmetic reasoning.",
  resultTitle: "Your Results",
  resultSubtitle: "Cognitive Ability Profile",
  shareText: (r) =>
    `My IQ (Cognitive) profile: Numerical ${r.percentages.NUM}%, Verbal ${r.percentages.VER}%, Logical ${r.percentages.LOG}%.`,
};

export default function IQTestPage() {
  const [locale, setLocale] = useState<LocaleState>("en");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: string) => {
    const translations: Record<string, Record<LocaleState, string>> = {
      title: { en: "IQ", es: "IQ", it: "QI" },
      subtitle: { en: "Cognitive Ability · Logic & Reasoning", es: "Capacidad Cognitiva · Lógica y Razonamiento", it: "Capacità Cognitiva · Logica e Ragionamento" },
      description: {
        en: "Quick cognitive assessment covering logic, pattern recognition, and arithmetic reasoning.",
        es: "Evaluación cognitiva rápida que cubre lógica, reconocimiento de patrones y razonamiento aritmético.",
        it: "Valutazione cognitiva rapida che copre logica, riconoscimento di schemi e ragionamento aritmetico.",
      },
      start: { en: "Start Test Now", es: "Comenzar el test ahora", it: "Inizia il test ora" },
      badge: { en: "Trending", es: "Tendencia", it: "Di tendenza" },
      duration: { en: "12 minutes", es: "12 minutos", it: "12 minuti" },
      questions: { en: "20 Questions", es: "20 Preguntas", it: "20 Domande" },
      whatDiscover: { en: "What You'll Discover", es: "Lo que descubrirás", it: "Cosa scoprirai" },
      discNum: {
        en: "Your numerical and arithmetic reasoning ability.",
        es: "Tu capacidad de razonamiento numérico y aritmético.",
        it: "La tua capacità di ragionamento numerico e aritmetico.",
      },
      discVer: {
        en: "Your verbal reasoning and vocabulary.",
        es: "Tu razonamiento verbal y vocabulario.",
        it: "Il tuo ragionamento verbale e vocabolario.",
      },
      discLog: {
        en: "Your logical and pattern-recognition ability.",
        es: "Tu capacidad lógica y de reconocimiento de patrones.",
        it: "La tua capacità logica e di riconoscimento di schemi.",
      },
      aboutTest: { en: "About This Test", es: "Sobre este test", it: "Informazioni su questo test" },
      aboutDesc: {
        en: "This quick cognitive assessment measures three core reasoning areas: numerical, verbal, and logical. It is inspired by progressive matrices and arithmetic reasoning tasks. It is a fun self-assessment, not a clinical IQ test.",
        es: "Esta evaluación cognitiva rápida mide tres áreas de razonamiento: numérica, verbal y lógica. Está inspirada en matrices progresivas y tareas de razonamiento aritmético. Es una autoevaluación divertida, no una prueba clínica de CI.",
        it: "Questa rapida valutazione cognitiva misura tre aree di ragionamento: numerica, verbale e logica. È ispirata a matrici progressive e compiti di ragionamento aritmetico. È un divertente autovalutazione, non un test clinico del QI.",
      },
      instantResults: { en: "Instant Results", es: "Resultados instantáneos", it: "Risultati istantanei" },
      instantDesc: {
        en: "Get your cognitive profile and clear insights immediately after completion.",
        es: "Obtén tu perfil cognitivo e información clara inmediatamente después de completar el test.",
        it: "Ottieni il tuo profilo cognitivo e informazioni chiare subito dopo il completamento.",
      },
    };
    return translations[key]?.[locale] || key;
  };

  const features = [
    { icon: "🔢", color: "text-brand-cyan", title: t("discNum") },
    { icon: "📖", color: "text-brand-purple", title: t("discVer") },
    { icon: "🧩", color: "text-brand-green", title: t("discLog") },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar locale={locale.toUpperCase()} onLocaleChange={(l) => setLocale(l as "en" | "es" | "it")} />

      <main className="flex-grow flex flex-col">
        <section className="relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-brand-cyan/20 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 text-center relative z-10">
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

            <Button variant="primary" size="lg" onClick={() => setIsModalOpen(true)} className="px-12">
              {t("start")}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            </Button>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-[#0B1220]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-10">
              {t("whatDiscover")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {features.map((feature, idx) => (
                <div key={idx} className="glass-card p-5 sm:p-6 text-left card-glow">
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <p className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-relaxed">{feature.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-8">
              {t("aboutTest")}
            </h2>
            <div className="glass-card p-6 sm:p-8">
              <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed mb-6">{t("aboutDesc")}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="badge badge-purple">Research-based</span>
                <span className="badge badge-cyan">Cognitive</span>
                <span className="badge badge-green">Instant Results</span>
              </div>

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

      <PsychologyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        locale={locale}
        test={IQ_TEST}
        config={IQ_CONFIG}
      />
    </div>
  );
}