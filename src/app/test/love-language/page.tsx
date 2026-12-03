"use client";

import React, { useEffect, useRef, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import loveData from "@/data/test-definitions/love-language.json";

type LocaleState = "en" | "es" | "it";

interface LoveQuestion {
  id: string;
  trait: string;
  textEN: string;
  textES: string;
  textIT: string;
}

const QUESTIONS = loveData.LOVE_LANGUAGE.questions as unknown as LoveQuestion[];

const LANGUAGES: Record<string, { icon: string; en: string; es: string; it: string; color: string }> = {
  WORDS: { icon: "💬", en: "Words of Affirmation", es: "Palabras de Afirmación", it: "Parole di Conferma", color: "#EC4899" },
  TIME: { icon: "⏳", en: "Quality Time", es: "Tiempo de Calidad", it: "Tempo di Qualità", color: "#06B6D4" },
  GIFTS: { icon: "🎁", en: "Gifts", es: "Regalos", it: "Regali", color: "#F59E0B" },
  ACTS: { icon: "🤝", en: "Acts of Service", es: "Actos de Servicio", it: "Gesti di Servizio", color: "#10B981" },
  TOUCH: { icon: "🤗", en: "Physical Touch", es: "Contacto Físico", it: "Contatto Fisico", color: "#8B5CF6" },
};

const ORDER = ["WORDS", "TIME", "GIFTS", "ACTS", "TOUCH"];

export default function LoveLanguageTestPage() {
  const [locale, setLocale] = useState<LocaleState>("en");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = (key: string) => {
    const translations: Record<string, Record<LocaleState, string>> = {
      title: { en: "Love Language", es: "Lenguaje de Amor", it: "Linguaggio d'Amore" },
      subtitle: { en: "Chapman's 5 Languages", es: "Los 5 de Chapman", it: "I 5 di Chapman" },
      description: {
        en: "Discover how you give and receive love: Words of Affirmation, Quality Time, Gifts, Acts of Service, or Physical Touch.",
        es: "Descubre cómo das y recibes amor: Palabras, Tiempo, Regalos, Actos de Servicio o Contacto Físico.",
        it: "Scopri come dai e ricevi amore: Parole, Tempo, Regali, Gesti di Servizio o Contatto Fisico.",
      },
      start: { en: "Start Test Now", es: "Comenzar el test ahora", it: "Inizia il test ora" },
      badge: { en: "Popular", es: "Popular", it: "Popolare" },
      duration: { en: "5 minutes", es: "5 minutos", it: "5 minuti" },
      questions: { en: "15 Questions", es: "15 Preguntas", it: "15 Domande" },
      whatDiscover: { en: "What You'll Discover", es: "Lo que descubrirás", it: "Cosa scoprirai" },
      disc: {
        en: "Your primary love language and how you prefer to give and receive affection.",
        es: "Tu lenguaje de amor principal y cómo prefieres dar y recibir afecto.",
        it: "Il tuo linguaggio d'amore principale e come preferisci dare e ricevere affetto.",
      },
      aboutTest: { en: "About This Test", es: "Sobre este test", it: "Informazioni su questo test" },
      aboutDesc: {
        en: "The 5 Love Languages, developed by Gary Chapman (1992), describe how people prefer to give and receive love. This 15-question ranking reveals which of the five languages resonates most with you.",
        es: "Los 5 Lenguajes del Amor, desarrollados por Gary Chapman (1992), describen cómo las personas prefieren dar y recibir amor. Este ranking de 15 preguntas revela cuál de los cinco idiomas resuena más contigo.",
        it: "I 5 Linguaggi dell'Amore, sviluppati da Gary Chapman (1992), descrivono come le persone preferiscono dare e ricevere amore. Questo ranking di 15 domande rivela quale dei cinque linguaggi risuona di più con te.",
      },
      instantResults: { en: "Instant Results", es: "Resultados instantáneos", it: "Risultati istantanei" },
      instantDesc: {
        en: "Get your love language profile and clear guidance immediately after completion.",
        es: "Obtén tu perfil de lenguaje de amor y orientación clara inmediatamente después de completar el test.",
        it: "Ottieni il tuo profilo del linguaggio d'amore e indicazioni chiare subito dopo il completamento.",
      },
    };
    return translations[key]?.[locale] || key;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar locale={locale.toUpperCase()} onLocaleChange={(l) => setLocale(l as "en" | "es" | "it")} />

      <main className="flex-grow flex flex-col">
        <section className="relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-b from-brand-pink/20 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 text-center relative z-10">
            <span className="badge badge-pink mb-6 inline-flex">{t("badge")}</span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-[1.1] tracking-tight">
              {t("title")}
            </h1>

            <p className="text-lg sm:text-xl text-brand-pink font-bold mb-4 tracking-wide">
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
                <div className="text-3xl mb-3">💖</div>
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
                <span className="badge badge-cyan">Chapman</span>
                <span className="badge badge-green">Instant Results</span>
              </div>

              <div className="bg-white/5 rounded-2xl p-5 sm:p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-pink/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-pink" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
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

      <LoveLanguageModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} locale={locale} />
    </div>
  );
}

type TestState = "intro" | "active" | "results";

function LoveLanguageModal({ isOpen, onClose, locale }: { isOpen: boolean; onClose: () => void; locale: LocaleState }) {
  const [testState, setTestState] = useState<TestState>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [fadeIn, setFadeIn] = useState(false);
  const autoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isOpen) {
      setFadeIn(false);
      requestAnimationFrame(() => setFadeIn(true));
    }
    return () => {
      if (autoTimer.current) clearTimeout(autoTimer.current);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setTestState("intro");
      setIndex(0);
      setAnswers({});
    }
  }, [isOpen]);

  const total = QUESTIONS.length;
  const question = QUESTIONS[index];
  const progress = Math.round(((index + 1) / total) * 100);
  const questionText = locale === "es" ? question.textES : locale === "it" ? question.textIT : question.textEN;

  const choose = (trait: string) => {
    setAnswers((prev) => ({ ...prev, [question.id]: trait }));
    if (autoTimer.current) clearTimeout(autoTimer.current);
    autoTimer.current = setTimeout(() => {
      if (index < total - 1) setIndex((p) => p + 1);
    }, 300);
  };

  const retake = () => {
    setAnswers({});
    setIndex(0);
    setTestState("intro");
  };

  const share = (platform: string) => {
    const text = shareText();
    const url = window.location.href;
    if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank");
    } else if (platform === "reddit") {
      window.open(`https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "pinterest") {
      window.open(`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`, "_blank");
    }
  };

  const shareText = () => {
    const top = topTraits();
    if (top.length === 1) {
      const l = LANGUAGES[top[0]];
      return `My love language is ${l[locale]}! ${l.icon}`;
    }
    return `My top love languages: ${top.map((k) => LANGUAGES[k][locale]).join(", ")}`;
  };

  const topTraits = (): string[] => {
    const counts: Record<string, number> = { WORDS: 0, TIME: 0, GIFTS: 0, ACTS: 0, TOUCH: 0 };
    for (const q of QUESTIONS) {
      const a = answers[q.id];
      if (a && counts[a] !== undefined) counts[a] += 1;
    }
    const max = Math.max(...Object.values(counts));
    return ORDER.filter((k) => counts[k] === max && max > 0);
  };

  if (!isOpen) return null;

  const counts: Record<string, number> = { WORDS: 0, TIME: 0, GIFTS: 0, ACTS: 0, TOUCH: 0 };
  for (const q of QUESTIONS) {
    const a = answers[q.id];
    if (a && counts[a] !== undefined) counts[a] += 1;
  }
  const top = topTraits();

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4">
      <div
        className={`w-full sm:max-w-lg bg-[#111827] rounded-t-[32px] sm:rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-white/10 flex flex-col max-h-[95vh] sm:max-h-[90vh] transition-all duration-300 ${fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 focus:outline-none"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex-1 overflow-y-auto scrollbar-none">
          {testState === "intro" && (
            <div className="p-6 sm:p-8 text-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-pink/20 to-brand-purple/20 animate-glow-pulse" />
                <div className="absolute inset-4 rounded-full bg-[#1E1B4B] flex items-center justify-center text-6xl">💖</div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="badge badge-cyan text-[10px]">100% Free</span>
                <span className="badge badge-purple text-[10px]">No Signup</span>
                <span className="badge badge-green text-[10px]">Scientific</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-tight">
                Love Language
                <br />
                <span className="text-gradient-primary">Chapman&apos;s 5 Languages</span>
              </h2>

              <p className="text-[#94A3B8] text-sm sm:text-base mb-2 font-medium">15 questions · ~5 minutes</p>

              <p className="text-[#CBD5E1] text-sm sm:text-base mb-8 max-w-xs mx-auto leading-relaxed">
                Rank how you prefer to give and receive love.
              </p>

              <Button variant="primary" size="lg" onClick={() => setTestState("active")} className="w-full sm:w-auto px-12">
                Start Test Now
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </Button>
            </div>
          )}

          {testState === "active" && (
            <div className="p-5 sm:p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-brand-cyan tracking-wide">
                      {locale === "es" ? `Pregunta ${index + 1} de ${total}` : locale === "it" ? `Domanda ${index + 1} di ${total}` : `Question ${index + 1} of ${total}`}
                    </span>
                    <span className="text-[10px] font-extrabold text-white bg-white/10 px-2 py-0.5 rounded-full">{progress}%</span>
                  </div>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full gradient-teal-cyan rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="relative bg-gradient-to-br from-brand-pink/10 to-brand-purple/10 border border-brand-pink/30 rounded-[24px] p-6 sm:p-8 mb-6 shadow-[0_0_30px_rgba(236,72,153,0.15)]">
                <p className="text-xl sm:text-2xl font-extrabold text-white text-center leading-snug mb-3">{questionText}</p>
                <p className="text-xs text-[#94A3B8] text-center font-medium">
                  {locale === "es" ? "Selecciona la opción que mejor te describa." : locale === "it" ? "Seleziona l'opzione che ti descrive meglio." : "Select the option that best describes you."}
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                {ORDER.map((key) => {
                  const lang = LANGUAGES[key];
                  const isSelected = answers[question.id] === key;
                  return (
                    <button
                      key={key}
                      onClick={() => choose(key)}
                      className={`relative w-full py-3.5 sm:py-4 px-5 rounded-2xl border-2 text-sm sm:text-base font-bold transition-all duration-200 text-left flex items-center gap-3 ${
                        isSelected
                          ? "bg-white/10 border-brand-pink text-white scale-[1.01]"
                          : "bg-white/5 border-white/10 text-[#CBD5E1] hover:border-brand-pink/40 hover:bg-white/10"
                      }`}
                    >
                      <span className="text-2xl w-10 h-10 flex items-center justify-center flex-shrink-0">{lang.icon}</span>
                      <span className="flex-1">{lang[locale]}</span>
                      {isSelected && (
                        <svg className="w-5 h-5 flex-shrink-0 text-brand-pink" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-3 mt-4">
                {index > 0 && (
                  <Button variant="ghost" size="md" onClick={() => setIndex((p) => p - 1)} className="flex-1">
                    {locale === "es" ? "Anterior" : locale === "it" ? "Precedente" : "Previous"}
                  </Button>
                )}
                {index === total - 1 ? (
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setTestState("results")}
                    disabled={answers[question.id] === undefined}
                    className={index === 0 ? "w-full" : "flex-1"}
                  >
                    See Results
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setIndex((p) => p + 1)}
                    disabled={answers[question.id] === undefined}
                    className={index === 0 ? "w-full" : "flex-1"}
                  >
                    {locale === "es" ? "Siguiente" : locale === "it" ? "Avanti" : "Next"}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Button>
                )}
              </div>
            </div>
          )}

          {testState === "results" && (
            <div className="p-5 sm:p-6">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-2">Your Results</h3>
              <p className="text-sm text-[#94A3B8] text-center mb-6 font-medium">Love Language Profile</p>

              <div className="space-y-4 mb-6">
                {ORDER.map((key) => {
                  const lang = LANGUAGES[key];
                  const pct = Math.round((counts[key] / total) * 100);
                  const isTop = top.includes(key);
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-bold text-white flex items-center gap-2">
                          <span>{lang.icon}</span>
                          {lang[locale]}
                          {isTop && <span className="badge badge-pink text-[9px]">Top</span>}
                        </span>
                        <span className="text-sm font-extrabold" style={{ color: lang.color }}>{pct}%</span>
                      </div>
                      <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${pct}%`, backgroundColor: lang.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-gradient-to-br from-brand-pink/10 to-brand-purple/10 border border-brand-pink/20 rounded-2xl p-4 sm:p-5 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{top.length === 1 ? LANGUAGES[top[0]].icon : "💖"}</span>
                  <span className="text-xs font-bold text-brand-pink uppercase tracking-wider">
                    {top.length === 1 ? "Your Primary Love Language" : "Your Love Language Blend"}
                  </span>
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {top.length === 1
                    ? LANGUAGES[top[0]][locale]
                    : top.map((k) => LANGUAGES[k][locale]).join(" · ")}
                </p>
              </div>

              <div className="mb-4">
                <p className="text-xs font-bold text-[#94A3B8] text-center mb-3 uppercase tracking-wider">
                  {locale === "es" ? "Compartir resultados" : locale === "it" ? "Condividi risultati" : "Share Results"}
                </p>
                <div className="flex justify-center gap-3">
                  <button onClick={() => share("twitter")} className="w-12 h-12 rounded-full bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 flex items-center justify-center hover:bg-[#1DA1F2]/20 transition-all duration-200" aria-label="Share on Twitter">
                    <svg className="w-5 h-5 text-[#1DA1F2]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </button>
                  <button onClick={() => share("pinterest")} className="w-12 h-12 rounded-full bg-brand-pink/10 border border-brand-pink/30 flex items-center justify-center hover:bg-brand-pink/20 transition-all duration-200" aria-label="Share on Pinterest">
                    <svg className="w-5 h-5 text-brand-pink" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.654 2.568-.992 3.995-.284 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                    </svg>
                  </button>
                  <button onClick={() => share("reddit")} className="w-12 h-12 rounded-full bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center hover:bg-brand-orange/20 transition-all duration-200" aria-label="Share on Reddit">
                    <svg className="w-5 h-5 text-brand-orange" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12.075a2.58 2.58 0 00-2.584-2.583c-.647 0-1.232.242-1.696.634-1.598-1.08-3.76-1.76-6.161-1.844l1.036-4.66 3.273.707A1.848 1.848 0 0017.6 4.68a1.848 1.848 0 10-3.696-.024l-3.672-.794a.396.396 0 00-.472.304l-1.165 5.226c-2.454.065-4.665.742-6.292 1.838a2.544 2.544 0 00-1.708-.648A2.58 2.58 0 000 12.075c0 1.01.586 1.879 1.437 2.306-.036.253-.054.512-.054.77 0 3.348 4.284 6.088 9.605 6.088s9.605-2.74 9.605-6.088c0-.258-.018-.517-.054-.77A2.604 2.604 0 0022 12.075z" />
                    </svg>
                  </button>
                </div>
              </div>

              <Button variant="secondary" size="md" onClick={retake} className="w-full">
                {locale === "es" ? "Hacer el test de nuevo" : locale === "it" ? "Rifai il test" : "Retake Test"}
              </Button>
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-white/5 bg-[#0B1220] flex-shrink-0">
          <p className="text-[10px] text-center text-[#94A3B8] font-medium leading-relaxed">
            {locale === "es" ? "Solo para fines educativos. No es un diagnóstico médico." : locale === "it" ? "Solo per scopi educativi. Non è una diagnosi medica." : "Educational purposes only. Not a medical diagnosis."}
          </p>
        </div>
      </div>
    </div>
  );
}