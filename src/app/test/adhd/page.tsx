"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PsychologyModal, { EngineConfig } from "@/components/test-engine/PsychologyModal";
import { TestDefinition } from "@/lib/scoring";
import adhdData from "@/data/test-definitions/adhd-asrs.json";

type LocaleState = "en" | "es" | "it";

const ADHD_TEST = adhdData.ADHD_ASRS as unknown as TestDefinition;

const ADHD_CONFIG: EngineConfig = {
  storageKey: "adhd_progress_",
  likertOptions: [
    { value: 1, emoji: "😴", labelEN: "Never", labelES: "Nunca", labelIT: "Mai", color: "bg-rose-500/10 border-rose-500/40 text-rose-300 hover:border-rose-400 hover:bg-rose-500/20" },
    { value: 2, emoji: "😐", labelEN: "Rarely", labelES: "Rara vez", labelIT: "Raramente", color: "bg-orange-500/10 border-orange-500/40 text-orange-300 hover:border-orange-400 hover:bg-orange-500/20" },
    { value: 3, emoji: "🤔", labelEN: "Sometimes", labelES: "A veces", labelIT: "A volte", color: "bg-amber-500/10 border-amber-500/40 text-amber-300 hover:border-amber-400 hover:bg-amber-500/20" },
    { value: 4, emoji: "🙂", labelEN: "Often", labelES: "A menudo", labelIT: "Spesso", color: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20" },
    { value: 5, emoji: "🤩", labelEN: "Very Often", labelES: "Muy a menudo", labelIT: "Molto spesso", color: "bg-teal-500/10 border-teal-500/40 text-teal-300 hover:border-teal-400 hover:bg-teal-500/20" },
  ],
  traitLabels: {
    IN: { en: "Inattention", es: "Inatención", it: "Disattenzione" },
    HY: { en: "Hyperactivity", es: "Hiperactividad", it: "Iperattività" },
  },
  traitColors: { IN: "#06B6D4", HY: "#F59E0B" },
  recommendations: {
    IN: {
      en: "Your inattention score suggests difficulty sustaining focus. Try breaking tasks into small steps, using reminders, and reducing distractions to stay on track.",
      es: "Tu puntuación de inatención sugiere dificultad para mantener la concentración. Prueba dividir las tareas en pasos pequeños, usar recordatorios y reducir distracciones.",
      it: "Il tuo punteggio di disattenzione suggerisce difficoltà a mantenere la concentrazione. Prova a suddividere i compiti in piccoli passi, usare promemoria e ridurre le distrazioni.",
    },
    HY: {
      en: "Your hyperactivity score suggests restlessness and excess energy. Channel it with regular exercise, movement breaks, and structured routines.",
      es: "Tu puntuación de hiperactividad sugiere inquietud y exceso de energía. Canalízala con ejercicio regular, pausas de movimiento y rutinas estructuradas.",
      it: "Il tuo punteggio di iperattività suggerisce irrequietezza ed eccesso di energia. Incanala con esercizio regolare, pause di movimento e routine strutturate.",
    },
  },
  introTitle: "ADHD Test",
  introSubtitle: "ASRS v1.1",
  introMeta: "18 questions · ~4 minutes",
  introDescription: "Screening for adult attention deficit hyperactivity disorder symptoms across inattention and hyperactivity.",
  resultTitle: "Your Results",
  resultSubtitle: "ADHD Symptom Profile",
  shareText: (r) =>
    `My ADHD (ASRS) Results: Inattention ${r.percentages.IN}%, Hyperactivity ${r.percentages.HY}%.`,
};

export default function AdhdTestPage() {
  const [locale, setLocale] = useState<LocaleState>("en");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: string) => {
    const translations: Record<string, Record<LocaleState, string>> = {
      title: { en: "ADHD Test", es: "Test de TDAH", it: "Test ADHD" },
      subtitle: { en: "ASRS v1.1 · Adult Self-Report", es: "ASRS v1.1 · Autoinforme para Adultos", it: "ASRS v1.1 · Autovalutazione per Adulti" },
      description: {
        en: "Understand your attention and activity patterns with the WHO Adult ADHD Self-Report Scale. A quick, science-backed screener for adults.",
        es: "Comprende tus patrones de atención y actividad con la Escala de Autoinforme de TDAH para Adultos de la OMS. Un cribado rápido y respaldado por la ciencia.",
        it: "Comprendi i tuoi modelli di attenzione e attività con la Scala di autovalutazione ADHD per adulti dell'OMS. Uno screening rapido e basato sulla scienza.",
      },
      start: { en: "Start Test Now", es: "Comenzar el test ahora", it: "Inizia il test ora" },
      badge: { en: "Trending", es: "Tendencia", it: "Di tendenza" },
      duration: { en: "4-5 minutes", es: "4-5 minutos", it: "4-5 minuti" },
      questions: { en: "18 Questions", es: "18 Preguntas", it: "18 Domande" },
      basedOn: { en: "Based on WHO ASRS v1.1", es: "Basado en OMS ASRS v1.1", it: "Basato su OMS ASRS v1.1" },
      whatDiscover: { en: "What You'll Discover", es: "Lo que descubrirás", it: "Cosa scoprirai" },
      discInattention: {
        en: "Your ability to focus, stay organized, and follow through on tasks.",
        es: "Tu capacidad de concentrarte, organizarte y completar tareas.",
        it: "La tua capacità di concentrarti, organizzarti e completare i compiti.",
      },
      discHyperactivity: {
        en: "Your restlessness, energy levels, and impulsivity patterns.",
        es: "Tu inquietud, niveles de energía y patrones de impulsividad.",
        it: "La tua irrequietezza, livelli di energia e schemi di impulsività.",
      },
      aboutTest: { en: "About This Test", es: "Sobre este test", it: "Informazioni su questo test" },
      aboutDesc: {
        en: "The Adult ADHD Self-Report Scale (ASRS v1.1) was developed by the World Health Organization in collaboration with researchers. Its 18 items describe how often specific attention and activity symptoms occur, providing a reliable self-screening snapshot for adults.",
        es: "La Escala de Autoinforme de TDAH para Adultos (ASRS v1.1) fue desarrollada por la Organización Mundial de la Salud junto con investigadores. Sus 18 ítems describen la frecuencia de síntomas de atención y actividad, ofreciendo un cribado confiable para adultos.",
        it: "La Scala di autovalutazione ADHD per adulti (ASRS v1.1) è stata sviluppata dall'Organizzazione Mondiale della Sanità insieme ai ricercatori. I suoi 18 item descrivono la frequenza dei sintomi di attenzione e attività, fornendo uno screening affidabile per gli adulti.",
      },
      instantResults: { en: "Instant Results", es: "Resultados instantáneos", it: "Risultati istantanei" },
      instantDesc: {
        en: "Get your personalized inattention and hyperactivity profile with clear scores and actionable insights immediately after completion.",
        es: "Obtén tu perfil personalizado de inatención e hiperactividad con puntuaciones claras e información útil inmediatamente después de completar el test.",
        it: "Ottieni il tuo profilo personalizzato di disattenzione e iperattività con punteggi chiari e consigli pratici subito dopo il completamento.",
      },
    };
    return translations[key]?.[locale] || key;
  };

  const features = [
    { icon: "🎯", color: "text-brand-cyan", title: t("discInattention") },
    { icon: "⚡", color: "text-brand-amber", title: t("discHyperactivity") },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar locale={locale.toUpperCase()} onLocaleChange={(l) => setLocale(l as "en" | "es" | "it")} />

      <main className="flex-grow flex flex-col">
        {/* Hero / Opening Preview */}
        <section className="relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-brand-purple/20 to-transparent blur-3xl pointer-events-none" />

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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <span className="badge badge-cyan">ASRS v1.1</span>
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
        test={ADHD_TEST}
        config={ADHD_CONFIG}
      />
    </div>
  );
}