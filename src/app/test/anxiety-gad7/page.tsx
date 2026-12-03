"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PsychologyModal, { EngineConfig } from "@/components/test-engine/PsychologyModal";
import { TestDefinition } from "@/lib/scoring";
import anxietyData from "@/data/test-definitions/anxiety-gad7.json";

type LocaleState = "en" | "es" | "it";

const ANXIETY_TEST = anxietyData.ANXIETY_GAD7 as unknown as TestDefinition;

const ANXIETY_CONFIG: EngineConfig = {
  storageKey: "anxiety_progress_",
  likertOptions: [
    { value: 1, emoji: "😴", labelEN: "Not at all", labelES: "Nada", labelIT: "Per niente", color: "bg-teal-500/10 border-teal-500/40 text-teal-300 hover:border-teal-400 hover:bg-teal-500/20" },
    { value: 2, emoji: "🙂", labelEN: "Several days", labelES: "Varios días", labelIT: "Diversi giorni", color: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20" },
    { value: 3, emoji: "😐", labelEN: "More than half the days", labelES: "Más de la mitad de los días", labelIT: "Più della metà dei giorni", color: "bg-amber-500/10 border-amber-500/40 text-amber-300 hover:border-amber-400 hover:bg-amber-500/20" },
    { value: 4, emoji: "😟", labelEN: "Nearly every day", labelES: "Casi todos los días", labelIT: "Quasi ogni giorno", color: "bg-orange-500/10 border-orange-500/40 text-orange-300 hover:border-orange-400 hover:bg-orange-500/20" },
  ],
  traitLabels: {
    GAD: { en: "Anxiety", es: "Ansiedad", it: "Ansia" },
  },
  traitColors: { GAD: "#8B5CF6" },
  recommendations: {
    GAD: {
      en: "Your anxiety score reflects how often worry affects you. Consider relaxation techniques, regular exercise, and talking to a professional if symptoms persist.",
      es: "Tu puntuación de ansiedad refleja la frecuencia con que la preocupación te afecta. Considera técnicas de relajación, ejercicio regular y consultar a un profesional si los síntomas persisten.",
      it: "Il tuo punteggio d'ansia riflette quanto spesso la preoccupazione ti colpisce. Considera tecniche di rilassamento, esercizio regolare e rivolgiti a un professionista se i sintomi persistono.",
    },
  },
  introTitle: "Anxiety Test",
  introSubtitle: "GAD-7 Scale",
  introMeta: "7 questions · ~3 minutes",
  introDescription: "A clinically validated self-assessment used by medical professionals to measure generalized anxiety over the past two weeks.",
  resultTitle: "Your Results",
  resultSubtitle: "Anxiety Severity (GAD-7)",
  shareText: (r) => `My Anxiety (GAD-7) score: ${r.percentages.GAD}%.`,
};

export default function AnxietyTestPage() {
  const [locale, setLocale] = useState<LocaleState>("en");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: string) => {
    const translations: Record<string, Record<LocaleState, string>> = {
      title: { en: "Anxiety", es: "Ansiedad", it: "Ansia" },
      subtitle: { en: "GAD-7 Scale · Clinically Validated", es: "Escala GAD-7 · Validado Clínicamente", it: "Scala GAD-7 · Validato Clinicamente" },
      description: {
        en: "A clinically validated self-assessment tool used by medical professionals to measure generalized anxiety levels over the past two weeks.",
        es: "Una herramienta de autoevaluación validada clínicamente y usada por profesionales médicos para medir los niveles de ansiedad generalizada en las últimas dos semanas.",
        it: "Uno strumento di autovalutazione validato clinicamente e usato dai professionisti medici per misurare i livelli di ansia generalizzata nelle ultime due settimane.",
      },
      start: { en: "Start Test Now", es: "Comenzar el test ahora", it: "Inizia il test ora" },
      badge: { en: "Clinically Validated", es: "Validado Clínicamente", it: "Validato Clinicamente" },
      duration: { en: "3 minutes", es: "3 minutos", it: "3 minuti" },
      questions: { en: "7 Questions", es: "7 Preguntas", it: "7 Domande" },
      whatDiscover: { en: "What You'll Discover", es: "Lo que descubrirás", it: "Cosa scoprirai" },
      discAn: {
        en: "Your generalized anxiety severity over the past two weeks.",
        es: "Tu nivel de ansiedad generalizada en las últimas dos semanas.",
        it: "Il tuo livello di ansia generalizzata nelle ultime due settimane.",
      },
      aboutTest: { en: "About This Test", es: "Sobre este test", it: "Informazioni su questo test" },
      aboutDesc: {
        en: "The GAD-7 (Generalized Anxiety Disorder-7) is a brief, clinically validated screening tool developed by Spitzer, Kroenke, Williams and Löwe (2006). Its 7 items measure how often core anxiety symptoms have occurred over the past two weeks, giving a reliable snapshot of anxiety severity.",
        es: "El GAD-7 (Trastorno de Ansiedad Generalizada-7) es una herramienta de cribado breve y validada clínicamente, desarrollada por Spitzer, Kroenke, Williams y Löwe (2006). Sus 7 ítems miden la frecuencia de los síntomas centrales de ansiedad en las últimas dos semanas.",
        it: "Il GAD-7 (Disturbo d'Ansia Generalizzata-7) è un breve strumento di screening validato clinicamente, sviluppato da Spitzer, Kroenke, Williams e Löwe (2006). I suoi 7 item misurano la frequenza dei sintomi centrali d'ansia nelle ultime due settimane.",
      },
      instantResults: { en: "Instant Results", es: "Resultados instantáneos", it: "Risultati istantanei" },
      instantDesc: {
        en: "Get your anxiety severity score and clear guidance immediately after completion.",
        es: "Obtén tu puntuación de severidad de ansiedad y orientación clara inmediatamente después de completar el test.",
        it: "Ottieni il tuo punteggio di severità dell'ansia e indicazioni chiare subito dopo il completamento.",
      },
    };
    return translations[key]?.[locale] || key;
  };

  const features = [{ icon: "🌙", color: "text-brand-purple", title: t("discAn") }];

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
                <span className="badge badge-cyan">GAD-7</span>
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
        test={ANXIETY_TEST}
        config={ANXIETY_CONFIG}
      />
    </div>
  );
}