"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PsychologyModal, { EngineConfig } from "@/components/test-engine/PsychologyModal";
import { TestDefinition } from "@/lib/scoring";
import darkTriadData from "@/data/test-definitions/dark-triad-sd3.json";

type LocaleState = "en" | "es" | "it";

const DARK_TRIAD_TEST = darkTriadData.DARKTRIAD_SD3 as unknown as TestDefinition;

const DARK_TRIAD_CONFIG: EngineConfig = {
  storageKey: "darktriad_progress_",
  likertOptions: [
    { value: 1, emoji: "😠", labelEN: "Strongly Disagree", labelES: "Totalmente en desacuerdo", labelIT: "Fortemente in disaccordo", color: "bg-rose-500/10 border-rose-500/40 text-rose-300 hover:border-rose-400 hover:bg-rose-500/20" },
    { value: 2, emoji: "😕", labelEN: "Disagree", labelES: "En desacuerdo", labelIT: "In disaccordo", color: "bg-orange-500/10 border-orange-500/40 text-orange-300 hover:border-orange-400 hover:bg-orange-500/20" },
    { value: 3, emoji: "🤔", labelEN: "Neutral", labelES: "Neutral", labelIT: "Neutro", color: "bg-amber-500/10 border-amber-500/40 text-amber-300 hover:border-amber-400 hover:bg-amber-500/20" },
    { value: 4, emoji: "🙂", labelEN: "Agree", labelES: "De acuerdo", labelIT: "D'accordo", color: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20" },
    { value: 5, emoji: "🤩", labelEN: "Strongly Agree", labelES: "Totalmente de acuerdo", labelIT: "Fortemente d'accordo", color: "bg-teal-500/10 border-teal-500/40 text-teal-300 hover:border-teal-400 hover:bg-teal-500/20" },
  ],
  traitLabels: {
    NARCISSISM: { en: "Narcissism", es: "Narcisismo", it: "Narcisismo" },
    MACHIAVELLIANISM: { en: "Machiavellianism", es: "Machiavelismo", it: "Machiavellismo" },
    PSYCHOPATHY: { en: "Psychopathy", es: "Psicopatía", it: "Psicopatia" },
  },
  traitColors: { NARCISSISM: "#8B5CF6", MACHIAVELLIANISM: "#10B981", PSYCHOPATHY: "#F59E0B" },
  recommendations: {
    NARCISSISM: {
      en: "Your narcissism score reflects a drive for recognition. Balance ambition with empathy and genuine listening to strengthen relationships.",
      es: "Tu puntuación de narcisismo refleja un afán de reconocimiento. Equilibra la ambición con la empatía y la escucha genuina.",
      it: "Il tuo punteggio di narcisismo riflette la ricerca di riconoscimento. Bilancia l'ambizione con l'empatia e l'ascolto genuino.",
    },
    MACHIAVELLIANISM: {
      en: "Your Machiavellianism score reflects a strategic, goal-focused style. Pair it with transparency to build lasting trust.",
      es: "Tu puntuación de maquiavelismo refleja un estilo estratégico y orientado a metas. Combínalo con transparencia para generar confianza.",
      it: "Il tuo punteggio di machiavellismo riflette uno stile strategico e orientato agli obiettivi. Uniscilo alla trasparenza per costruire fiducia.",
    },
    PSYCHOPATHY: {
      en: "Your psychopathy score reflects boldness and risk tolerance. Channel it with clear ethics and consider the impact on others.",
      es: "Tu puntuación de psicopatía refleja audacia y tolerancia al riesgo. Canalízala con ética clara y considera el impacto en los demás.",
      it: "Il tuo punteggio di psicopatia riflette audacia e tolleranza al rischio. Canalizzala con un'etica chiara e considera l'impatto sugli altri.",
    },
  },
  introTitle: "Dark Triad",
  introSubtitle: "SD3 Scale",
  introMeta: "27 questions · ~5 minutes",
  introDescription: "Explore the dark side of your personality: Narcissism, Machiavellianism, and Psychopathy.",
  resultTitle: "Your Results",
  resultSubtitle: "Dark Triad Profile (SD3)",
  shareText: (r) =>
    `My Dark Triad (SD3): Narcissism ${r.percentages.NARCISSISM}%, Machiavellianism ${r.percentages.MACHIAVELLIANISM}%, Psychopathy ${r.percentages.PSYCHOPATHY}%.`,
};

export default function DarkTriadTestPage() {
  const [locale, setLocale] = useState<LocaleState>("en");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: string) => {
    const translations: Record<string, Record<LocaleState, string>> = {
      title: { en: "Dark Triad", es: "Tríada Oscura", it: "Triade Oscura" },
      subtitle: { en: "SD3 Scale · Personality", es: "Escala SD3 · Personalidad", it: "Scala SD3 · Personalità" },
      description: {
        en: "Explore the dark side of your personality by measuring traits of Narcissism, Machiavellianism, and Psychopathy. A high-engagement screener.",
        es: "Explora el lado oscuro de tu personalidad midiendo rasgos de Narcisismo, Maquiavelismo y Psicopatía. Un cribado de alta interacción.",
        it: "Esplora il lato oscuro della tua personalità misurando tratti di Narcisismo, Machiavellismo e Psicopatia. Uno screening ad alto coinvolgimento.",
      },
      start: { en: "Start Test Now", es: "Comenzar el test ahora", it: "Inizia il test ora" },
      badge: { en: "Trending", es: "Tendencia", it: "Di tendenza" },
      duration: { en: "5-7 minutes", es: "5-7 minutos", it: "5-7 minuti" },
      questions: { en: "27 Questions", es: "27 Preguntas", it: "27 Domande" },
      whatDiscover: { en: "What You'll Discover", es: "Lo que descubrirás", it: "Cosa scoprirai" },
      discNarc: {
        en: "Your drive for status, admiration, and recognition.",
        es: "Tu impulso por el estatus, la admiración y el reconocimiento.",
        it: "La tua spinta verso lo status, l'ammirazione e il riconoscimento.",
      },
      discMach: {
        en: "Your strategic, manipulative, and goal-oriented tendencies.",
        es: "Tus tendencias estratégicas, manipuladoras y orientadas a metas.",
        it: "Le tue tendenze strategiche, manipolatorie e orientate agli obiettivi.",
      },
      discPsy: {
        en: "Your boldness, impulsivity, and emotional detachment.",
        es: "Tu audacia, impulsividad y desapego emocional.",
        it: "La tua audacia, impulsività e distacco emotivo.",
      },
      aboutTest: { en: "About This Test", es: "Sobre este test", it: "Informazioni su questo test" },
      aboutDesc: {
        en: "The Short Dark Triad (SD3), developed by Jones and Paulhus (2014), measures three socially aversive personality traits: Narcissism, Machiavellianism, and Psychopathy. Its 27 items provide a reliable snapshot of these dimensions.",
        es: "La Short Dark Triad (SD3), desarrollada por Jones y Paulhus (2014), mide tres rasgos de personalidad socialmente aversivos: Narcisismo, Maquiavelismo y Psicopatía. Sus 27 ítems ofrecen un perfil confiable.",
        it: "La Short Dark Triad (SD3), sviluppata da Jones e Paulhus (2014), misura tre tratti di personalità socialmente avversivi: Narcisismo, Machiavellismo e Psicopatia. I suoi 27 item forniscono un profilo affidabile.",
      },
      instantResults: { en: "Instant Results", es: "Resultados instantáneos", it: "Risultati istantanei" },
      instantDesc: {
        en: "Get your dark triad scores and clear insights immediately after completion.",
        es: "Obtén tus puntuaciones de tríada oscura e información clara inmediatamente después de completar el test.",
        it: "Ottieni i tuoi punteggi della triade oscura e informazioni chiare subito dopo il completamento.",
      },
    };
    return translations[key]?.[locale] || key;
  };

  const features = [
    { icon: "👑", color: "text-brand-purple", title: t("discNarc") },
    { icon: "♟️", color: "text-brand-green", title: t("discMach") },
    { icon: "😈", color: "text-brand-amber", title: t("discPsy") },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar locale={locale.toUpperCase()} onLocaleChange={(l) => setLocale(l as "en" | "es" | "it")} />

      <main className="flex-grow flex flex-col">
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
                <span className="badge badge-cyan">SD3</span>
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
        test={DARK_TRIAD_TEST}
        config={DARK_TRIAD_CONFIG}
      />
    </div>
  );
}