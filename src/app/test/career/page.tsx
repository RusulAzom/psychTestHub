"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import PsychologyModal, { EngineConfig } from "@/components/test-engine/PsychologyModal";
import { TestDefinition } from "@/lib/scoring";
import careerData from "@/data/test-definitions/career-riasec.json";

type LocaleState = "en" | "es" | "it";

const CAREER_TEST = careerData.CAREER_RIASEC as unknown as TestDefinition;

const CAREER_CONFIG: EngineConfig = {
  storageKey: "career_progress_",
  likertOptions: [
    { value: 1, emoji: "😖", labelEN: "Strongly Dislike", labelES: "Me disgusta mucho", labelIT: "Mi dispiace molto", color: "bg-rose-500/10 border-rose-500/40 text-rose-300 hover:border-rose-400 hover:bg-rose-500/20" },
    { value: 2, emoji: "😕", labelEN: "Dislike", labelES: "Me disgusta", labelIT: "Mi dispiace", color: "bg-orange-500/10 border-orange-500/40 text-orange-300 hover:border-orange-400 hover:bg-orange-500/20" },
    { value: 3, emoji: "😐", labelEN: "Neutral", labelES: "Neutral", labelIT: "Neutro", color: "bg-amber-500/10 border-amber-500/40 text-amber-300 hover:border-amber-400 hover:bg-amber-500/20" },
    { value: 4, emoji: "🙂", labelEN: "Like", labelES: "Me gusta", labelIT: "Mi piace", color: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20" },
    { value: 5, emoji: "🤩", labelEN: "Strongly Like", labelES: "Me gusta mucho", labelIT: "Mi piace molto", color: "bg-teal-500/10 border-teal-500/40 text-teal-300 hover:border-teal-400 hover:bg-teal-500/20" },
  ],
  traitLabels: {
    RIASEC_R: { en: "Realistic", es: "Realista", it: "Realistico" },
    RIASEC_I: { en: "Investigative", es: "Investigador", it: "Investigativo" },
    RIASEC_A: { en: "Artistic", es: "Artístico", it: "Artistico" },
    RIASEC_S: { en: "Social", es: "Social", it: "Sociale" },
    RIASEC_E: { en: "Enterprising", es: "Emprendedor", it: "Intraprendente" },
    RIASEC_C: { en: "Conventional", es: "Convencional", it: "Convenzionale" },
  },
  traitColors: { RIASEC_R: "#EF4444", RIASEC_I: "#06B6D4", RIASEC_A: "#8B5CF6", RIASEC_S: "#10B981", RIASEC_E: "#F59E0B", RIASEC_C: "#EC4899" },
  recommendations: {
    RIASEC_R: {
      en: "Realistic types enjoy practical, hands-on work. Explore skilled trades, engineering, or outdoor roles.",
      es: "Los tipos realistas disfrutan el trabajo práctico. Explora oficios, ingeniería o roles al aire libre.",
      it: "I tipi realistici amano il lavoro pratico. Esplora mestieri, ingegneria o ruoli all'aperto.",
    },
    RIASEC_I: {
      en: "Investigative types enjoy analysis and research. Explore science, data, or R&D roles.",
      es: "Los tipos investigadores disfrutan el análisis. Explora ciencia, datos o roles de I+D.",
      it: "I tipi investigativi amano l'analisi. Esplora scienza, dati o ruoli di R&S.",
    },
    RIASEC_A: {
      en: "Artistic types enjoy creativity and expression. Explore design, media, or the arts.",
      es: "Los tipos artísticos disfrutan la creatividad. Explora diseño, medios o artes.",
      it: "I tipi artistici amano la creatività. Esplora design, media o arti.",
    },
    RIASEC_S: {
      en: "Social types enjoy helping and teaching. Explore education, healthcare, or counseling.",
      es: "Los tipos sociales disfrutan ayudar. Explora educación, salud o consejería.",
      it: "I tipi sociali amano aiutare. Esplora istruzione, sanità o consulenza.",
    },
    RIASEC_E: {
      en: "Enterprising types enjoy leading and persuading. Explore management, sales, or entrepreneurship.",
      es: "Los tipos emprendedores disfrutan liderar. Explora gestión, ventas o emprendimiento.",
      it: "I tipi intraprendenti amano guidare. Esplora gestione, vendite o imprenditoria.",
    },
    RIASEC_C: {
      en: "Conventional types enjoy structure and detail. Explore accounting, admin, or operations.",
      es: "Los tipos convencionales disfrutan la estructura. Explora contabilidad, administración u operaciones.",
      it: "I tipi convenzionali amano la struttura. Esplora contabilità, amministrazione o operazioni.",
    },
  },
  introTitle: "Career Fit",
  introSubtitle: "RIASEC Model",
  introMeta: "48 questions · ~7 minutes",
  introDescription: "Discover work environments and roles aligned with your interests and personality.",
  resultTitle: "Your Results",
  resultSubtitle: "Career Interest Profile (RIASEC)",
  shareText: (r) =>
    `My RIASEC Career profile: Realistic ${r.percentages.RIASEC_R}%, Investigative ${r.percentages.RIASEC_I}%, Artistic ${r.percentages.RIASEC_A}%, Social ${r.percentages.RIASEC_S}%, Enterprising ${r.percentages.RIASEC_E}%, Conventional ${r.percentages.RIASEC_C}%.`,
};

export default function CareerTestPage() {
  const [locale, setLocale] = useState<LocaleState>("en");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: string) => {
    const translations: Record<string, Record<LocaleState, string>> = {
      title: { en: "Career Fit", es: "Ajuste Profesional", it: "Idoneità Professionale" },
      subtitle: { en: "RIASEC Model · Interests", es: "Modelo RIASEC · Intereses", it: "Modello RIASEC · Interessi" },
      description: {
        en: "Discover work environments and roles aligned with your interests and personality.",
        es: "Descubre entornos de trabajo y roles alineados con tus intereses y personalidad.",
        it: "Scopri ambienti di lavoro e ruoli allineati ai tuoi interessi e alla tua personalità.",
      },
      start: { en: "Start Test Now", es: "Comenzar el test ahora", it: "Inizia il test ora" },
      badge: { en: "Popular", es: "Popular", it: "Popolare" },
      duration: { en: "7 minutes", es: "7 minutos", it: "7 minuti" },
      questions: { en: "48 Questions", es: "48 Preguntas", it: "48 Domande" },
      whatDiscover: { en: "What You'll Discover", es: "Lo que descubrirás", it: "Cosa scoprirai" },
      disc: {
        en: "Your top RIASEC interest areas and the work environments that fit you.",
        es: "Tus áreas de interés RIASEC principales y los entornos laborales que te encajan.",
        it: "Le tue aree di interesse RIASEC principali e gli ambienti di lavoro adatti a te.",
      },
      aboutTest: { en: "About This Test", es: "Sobre este test", it: "Informazioni su questo test" },
      aboutDesc: {
        en: "The RIASEC model by John Holland (1997) classifies people and work into six interest types: Realistic, Investigative, Artistic, Social, Enterprising, and Conventional. This 48-item assessment reveals which environments align with your interests.",
        es: "El modelo RIASEC de John Holland (1997) clasifica personas y trabajos en seis tipos de interés: Realista, Investigador, Artístico, Social, Emprendedor y Convencional. Esta evaluación de 48 ítems revela qué entornos se alinean con tus intereses.",
        it: "Il modello RIASEC di John Holland (1997) classifica persone e lavori in sei tipi di interesse: Realistico, Investigativo, Artistico, Sociale, Intraprendente e Convenzionale. Questa valutazione di 48 item rivela quali ambienti si allineano ai tuoi interessi.",
      },
      instantResults: { en: "Instant Results", es: "Resultados instantáneos", it: "Risultati istantanei" },
      instantDesc: {
        en: "Get your RIASEC profile and clear career guidance immediately after completion.",
        es: "Obtén tu perfil RIASEC y orientación profesional clara inmediatamente después de completar el test.",
        it: "Ottieni il tuo profilo RIASEC e indicazioni professionali chiare subito dopo il completamento.",
      },
    };
    return translations[key]?.[locale] || key;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar locale={locale.toUpperCase()} onLocaleChange={(l) => setLocale(l as "en" | "es" | "it")} />

      <main className="flex-grow flex flex-col">
        <section className="relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-brand-green/20 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 text-center relative z-10">
            <span className="badge badge-pink mb-6 inline-flex">{t("badge")}</span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-[1.1] tracking-tight">
              {t("title")}
            </h1>

            <p className="text-lg sm:text-xl text-brand-green font-bold mb-4 tracking-wide">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-5 sm:p-6 text-left card-glow">
                <div className="text-3xl mb-3">💼</div>
                <p className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-relaxed">{t("disc")}</p>
              </div>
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
                <span className="badge badge-cyan">RIASEC</span>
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
        test={CAREER_TEST}
        config={CAREER_CONFIG}
      />
    </div>
  );
}