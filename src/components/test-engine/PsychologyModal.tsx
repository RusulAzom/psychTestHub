"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { TestDefinition, Locale, ScoringResult, calculateScore, getTraitLabel, getTraitColor } from "@/lib/scoring";
import { trackTestStart, trackTestComplete } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import bigFiveData from "@/data/test-definitions/big-five-ipip-50.json";

type TestState = "intro" | "active" | "results";

export interface LikertOption {
  value: number;
  emoji: string;
  labelEN: string;
  labelES: string;
  labelIT: string;
  color: string;
}

export interface EngineConfig {
  storageKey: string;
  likertOptions: LikertOption[];
  traitLabels?: Record<string, { en: string; es: string; it: string }>;
  traitColors?: Record<string, string>;
  recommendations?: Record<string, { en: string; es: string; it: string }>;
  introTitle: string;
  introSubtitle: string;
  introMeta: string;
  introDescription: string;
  resultTitle: string;
  resultSubtitle: string;
  shareText: (result: ScoringResult) => string;
}

const DEFAULT_LIKERT: LikertOption[] = [
  { value: 1, emoji: "😠", labelEN: "Strongly Disagree", labelES: "Totalmente en desacuerdo", labelIT: "Fortemente in disaccordo", color: "bg-rose-500/10 border-rose-500/40 text-rose-300 hover:border-rose-400 hover:bg-rose-500/20" },
  { value: 2, emoji: "😕", labelEN: "Disagree", labelES: "En desacuerdo", labelIT: "In disaccordo", color: "bg-orange-500/10 border-orange-500/40 text-orange-300 hover:border-orange-400 hover:bg-orange-500/20" },
  { value: 3, emoji: "🤔", labelEN: "Neutral", labelES: "Neutral", labelIT: "Neutro", color: "bg-amber-500/10 border-amber-500/40 text-amber-300 hover:border-amber-400 hover:bg-amber-500/20" },
  { value: 4, emoji: "🙂", labelEN: "Agree", labelES: "De acuerdo", labelIT: "D'accordo", color: "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20" },
  { value: 5, emoji: "🤩", labelEN: "Strongly Agree", labelES: "Totalmente de acuerdo", labelIT: "Fortemente d'accordo", color: "bg-teal-500/10 border-teal-500/40 text-teal-300 hover:border-teal-400 hover:bg-teal-500/20" },
];

const DEFAULT_TRAIT_LABELS: Record<string, { en: string; es: string; it: string }> = {
  O: { en: "Openness", es: "Apertura", it: "Apertura" },
  C: { en: "Conscientiousness", es: "Responsabilidad", it: "Coscienziosità" },
  E: { en: "Extraversion", es: "Extraversión", it: "Estroversione" },
  A: { en: "Agreeableness", es: "Amabilidad", it: "Amicalità" },
  N: { en: "Neuroticism", es: "Neuroticismo", it: "Nevroticismo" },
};

const DEFAULT_TRAIT_COLORS: Record<string, string> = {
  O: "#06B6D4",
  C: "#8B5CF6",
  E: "#EC4899",
  A: "#10B981",
  N: "#F59E0B",
};

const DEFAULT_RECOMMENDATIONS: Record<string, { en: string; es: string; it: string }> = {
  O: {
    en: "Your high openness suggests creative problem-solving. Consider exploring art, new skills, or innovative projects to stay fulfilled.",
    es: "Tu alta apertura sugiere una resolución creativa de problemas. Considera explorar el arte, nuevas habilidades o proyectos innovadores para sentirte realizado.",
    it: "La tua alta apertura suggerisce una risoluzione creativa dei problemi. Prova a esplorare l'arte, nuove competenze o progetti innovativi per sentirti realizzato.",
  },
  C: {
    en: "Your conscientiousness shows strong discipline. Use structured routines and goal-setting to maximize productivity and long-term success.",
    es: "Tu responsabilidad muestra una fuerte disciplina. Usa rutinas estructuradas y establecimiento de metas para maximizar la productividad y el éxito a largo plazo.",
    it: "La tua coscienziosità mostra una forte disciplina. Usa routine strutturate e definizione di obiettivi per massimizzare produttività e successo a lungo termine.",
  },
  E: {
    en: "Your extraversion energizes social settings. Maintain regular social interaction and collaborative environments to thrive personally and professionally.",
    es: "Tu extraversión energiza los entornos sociales. Mantén interacción social regular y ambientes colaborativos para prosperar personal y profesionalmente.",
    it: "La tua estroversione energizza gli ambienti sociali. Mantieni interazioni sociali regolari e contesti collaborativi per prosperare personalmente e professionalmente.",
  },
  A: {
    en: "Your agreeableness supports strong relationships. Set healthy boundaries and practice assertive communication to maintain balance.",
    es: "Tu amabilidad apoya relaciones sólidas. Establece límites saludables y practica la comunicación asertiva para mantener el equilibrio.",
    it: "La tua amicalità supporta relazioni solide. Stabilisci confini sani e pratica la comunicazione assertiva per mantenere l'equilibrio.",
  },
  N: {
    en: "Your neuroticism reflects emotional sensitivity. Try mindfulness, journaling, or therapy to build resilience and reduce stress.",
    es: "Tu neuroticismo refleja sensibilidad emocional. Prueba mindfulness, llevar un diario o terapia para construir resiliencia y reducir el estrés.",
    it: "Il tuo nevroticismo riflette sensibilità emotiva. Prova mindfulness, tenere un diario o terapia per costruire resilienza e ridurre lo stress.",
  },
};

const BIG_FIVE_CONFIG: EngineConfig = {
  storageKey: "bigfive_progress_",
  likertOptions: DEFAULT_LIKERT,
  traitLabels: DEFAULT_TRAIT_LABELS,
  traitColors: DEFAULT_TRAIT_COLORS,
  recommendations: DEFAULT_RECOMMENDATIONS,
  introTitle: "Big Five Personality",
  introSubtitle: "OCEAN Model",
  introMeta: "50 questions · ~8 minutes",
  introDescription: "Discover your Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism.",
  resultTitle: "Your Results",
  resultSubtitle: "Big Five Personality Profile",
  shareText: (r) =>
    `My Big Five Personality Results: Openness ${r.percentages.O}%, Conscientiousness ${r.percentages.C}%, Extraversion ${r.percentages.E}%, Agreeableness ${r.percentages.A}%, Neuroticism ${r.percentages.N}%`,
};

interface PsychologyModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
  test?: TestDefinition;
  config?: EngineConfig;
}

function getLikertLabel(locale: Locale): string {
  if (locale === "es") return "Selecciona la opción que mejor te describa.";
  if (locale === "it") return "Seleziona l'opzione che ti descrive meglio.";
  return "Select the option that best describes you.";
}

function getProgressLabel(locale: Locale, current: number, total: number): string {
  if (locale === "es") return `Pregunta ${current} de ${total}`;
  if (locale === "it") return `Domanda ${current} di ${total}`;
  return `Question ${current} of ${total}`;
}

function getSavedLabel(locale: Locale): string {
  if (locale === "es") return "Tu progreso está guardado";
  if (locale === "it") return "I tuoi progressi sono salvati";
  return "Your progress is saved";
}

function getStartLabel(locale: Locale): string {
  if (locale === "es") return "Comenzar el test ahora";
  if (locale === "it") return "Inizia il test ora";
  return "Start Test Now";
}

function getPrevLabel(locale: Locale): string {
  if (locale === "es") return "Anterior";
  if (locale === "it") return "Precedente";
  return "Previous";
}

function getNextLabel(locale: Locale): string {
  if (locale === "es") return "Siguiente";
  if (locale === "it") return "Avanti";
  return "Next";
}

function getShareLabel(locale: Locale): string {
  if (locale === "es") return "Compartir resultados";
  if (locale === "it") return "Condividi risultati";
  return "Share Results";
}

function getRetakeLabel(locale: Locale): string {
  if (locale === "es") return "Hacer el test de nuevo";
  if (locale === "it") return "Rifai il test";
  return "Retake Test";
}

function getDisclaimer(locale: Locale): string {
  if (locale === "es") return "Solo para fines educativos. No es un diagnóstico médico.";
  if (locale === "it") return "Solo per scopi educativi. Non è una diagnosi medica.";
  return "Educational purposes only. Not a medical diagnosis.";
}

function getAITitle(locale: Locale): string {
  if (locale === "es") return "Recomendación personalizada";
  if (locale === "it") return "Consiglio personalizzato";
  return "Personalized insight";
}

export default function PsychologyModal({
  isOpen,
  onClose,
  locale,
  test = bigFiveData.BIGFIVE_IPIP50 as unknown as TestDefinition,
  config = BIG_FIVE_CONFIG,
}: PsychologyModalProps) {
  const [testState, setTestState] = useState<TestState>("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showSaved, setShowSaved] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const autoAdvanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalQuestions = test.questions.length;
  const currentQuestion = test.questions[currentQuestionIndex];
  const progress = Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100);

  useEffect(() => {
    if (isOpen) {
      setFadeIn(false);
      requestAnimationFrame(() => setFadeIn(true));
    }
    return () => {
      if (autoAdvanceTimer.current) clearTimeout(autoAdvanceTimer.current);
    };
  }, [isOpen]);

  const saveProgress = useCallback(() => {
    try {
      localStorage.setItem(
        `${config.storageKey}${locale}`,
        JSON.stringify({ answers, currentQuestionIndex })
      );
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 3000);
    } catch {
      // localStorage unavailable
    }
  }, [answers, currentQuestionIndex, locale, config.storageKey]);

  useEffect(() => {
    if (testState === "active") {
      saveProgress();
    }
  }, [answers, currentQuestionIndex, testState, saveProgress]);

  useEffect(() => {
    if (isOpen) {
      try {
        const saved = localStorage.getItem(`${config.storageKey}${locale}`);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.answers && Object.keys(parsed.answers).length > 0) {
            setAnswers(parsed.answers);
            setCurrentQuestionIndex(parsed.currentQuestionIndex || 0);
          }
        }
      } catch {
        // ignore
      }
    } else {
      setTestState("intro");
      setCurrentQuestionIndex(0);
      setAnswers({});
      setShowSaved(false);
    }
  }, [isOpen, locale, config.storageKey]);

  const handleAnswer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const advanceAfterAnswer = useCallback(() => {
    if (autoAdvanceTimer.current) clearTimeout(autoAdvanceTimer.current);
    autoAdvanceTimer.current = setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      }
    }, 500);
  }, [currentQuestionIndex, totalQuestions]);

  const handleAnswerAndAdvance = (value: number) => {
    handleAnswer(value);
    advanceAfterAnswer();
  };

  useEffect(() => {
    if (answers[currentQuestion.id] !== undefined && testState === "active") {
      advanceAfterAnswer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers[currentQuestion.id]]);

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleStart = () => {
    trackTestStart({ testId: test.id, testName: test.name, category: test.parentId });
    setTestState("active");
  };

  const handleSubmit = () => {
    setTestState("results");
    saveProgress();
    const result = calculateScore(test, answers);
    trackTestComplete({
      testId: test.id,
      testName: test.name,
      category: test.parentId,
      scores: result.percentages,
    });
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setTestState("intro");
    localStorage.removeItem(`${config.storageKey}${locale}`);
  };

  const handleShare = (platform: string) => {
    const result = calculateScore(test, answers);
    const text = config.shareText(result);
    const url = window.location.href;

    if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank");
    } else if (platform === "reddit") {
      window.open(`https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`, "_blank");
    } else if (platform === "pinterest") {
      window.open(`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`, "_blank");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4">
      <div
        className={`w-full sm:max-w-lg bg-[#111827] rounded-t-[32px] sm:rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-white/10 flex flex-col max-h-[95vh] sm:max-h-[90vh] transition-all duration-300 ${fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 focus:outline-none"
          aria-label="Close"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div ref={contentRef} className="flex-1 overflow-y-auto scrollbar-none">
          {testState === "intro" && (
            <IntroView locale={locale} config={config} onStart={handleStart} />
          )}

          {testState === "active" && (
            <QuestionView
              locale={locale}
              config={config}
              question={currentQuestion}
              questionIndex={currentQuestionIndex}
              totalQuestions={totalQuestions}
              progress={progress}
              selectedAnswer={answers[currentQuestion.id]}
              onAnswer={handleAnswerAndAdvance}
              onNext={handleNext}
              onPrev={handlePrev}
              onSubmit={handleSubmit}
              showSaved={showSaved}
              isFirst={currentQuestionIndex === 0}
              isLast={currentQuestionIndex === totalQuestions - 1}
            />
          )}

          {testState === "results" && (
            <ResultsView
              locale={locale}
              config={config}
              test={test}
              answers={answers}
              onRetake={handleRetake}
              onShare={handleShare}
            />
          )}
        </div>

        {/* Global disclaimer */}
        <div className="px-5 py-3 border-t border-white/5 bg-[#0B1220] flex-shrink-0">
          <p className="text-[10px] text-center text-[#94A3B8] font-medium leading-relaxed flex items-center justify-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-brand-amber flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {getDisclaimer(locale)}
          </p>
        </div>
      </div>
    </div>
  );
}

function IntroView({ locale, config, onStart }: { locale: Locale; config: EngineConfig; onStart: () => void }) {
  return (
    <div className="p-6 sm:p-8 text-center">
      {/* Hero visual */}
      <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 animate-glow-pulse" />
        <div className="absolute inset-4 rounded-full bg-[#1E1B4B] flex items-center justify-center">
          <svg className="w-20 h-20 text-brand-purple" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
          </svg>
        </div>
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        <span className="badge badge-cyan text-[10px]">100% Free</span>
        <span className="badge badge-purple text-[10px]">No Signup</span>
        <span className="badge badge-green text-[10px]">Scientific</span>
      </div>

      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-tight">
        {config.introTitle}
        <br />
        <span className="text-gradient-primary">{config.introSubtitle}</span>
      </h2>

      <p className="text-[#94A3B8] text-sm sm:text-base mb-2 font-medium">
        {config.introMeta}
      </p>

      <p className="text-[#CBD5E1] text-sm sm:text-base mb-8 max-w-xs mx-auto leading-relaxed">
        {config.introDescription}
      </p>

      <Button variant="primary" size="lg" onClick={onStart} className="w-full sm:w-auto px-12">
        {getStartLabel(locale)}
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
      </Button>
    </div>
  );
}

function QuestionView({
  locale,
  config,
  question,
  questionIndex,
  totalQuestions,
  progress,
  selectedAnswer,
  onAnswer,
  onNext,
  onPrev,
  onSubmit,
  showSaved,
  isFirst,
  isLast,
}: {
  locale: Locale;
  config: EngineConfig;
  question: { id: string; trait: string; textEN: string; textES: string; textIT: string };
  questionIndex: number;
  totalQuestions: number;
  progress: number;
  selectedAnswer: number | undefined;
  onAnswer: (value: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
  showSaved: boolean;
  isFirst: boolean;
  isLast: boolean;
}) {
  const questionText = locale === "es" ? question.textES : locale === "it" ? question.textIT : question.textEN;
  const instruction = getLikertLabel(locale);
  const progressLabel = getProgressLabel(locale, questionIndex + 1, totalQuestions);
  const savedLabel = getSavedLabel(locale);
  const traitLabel = config.traitLabels?.[question.trait]?.en || getTraitLabel(question.trait, "en");
  const traitColor = config.traitColors?.[question.trait] || getTraitColor(question.trait);

  return (
    <div className="p-5 sm:p-6">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-brand-cyan tracking-wide">{progressLabel}</span>
            <span className="text-[10px] font-extrabold text-white bg-white/10 px-2 py-0.5 rounded-full">{progress}%</span>
          </div>
          {showSaved && (
            <span className="badge badge-green text-[9px] animate-fade-in">{savedLabel}</span>
          )}
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full gradient-teal-cyan rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card - Highlighted */}
      <div className="relative bg-gradient-to-br from-brand-purple/10 to-brand-cyan/10 border border-brand-purple/30 rounded-[24px] p-6 sm:p-8 mb-6 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
        <div className="absolute inset-0 rounded-[24px] bg-gradient-to-br from-brand-purple/5 to-transparent pointer-events-none" />

        {/* Trait indicator */}
        <div className="inline-flex items-center gap-2 mb-4">
          <span
            className="w-3 h-3 rounded-full shadow-[0_0_8px_rgba(139,92,246,0.6)]"
            style={{ backgroundColor: traitColor }}
          />
          <span className="text-xs font-bold text-white uppercase tracking-widest">
            {traitLabel}
          </span>
        </div>

        {/* Question */}
        <p className="text-xl sm:text-2xl font-extrabold text-white text-center leading-snug mb-3">
          {questionText}
        </p>
        <p className="text-xs text-[#94A3B8] text-center font-medium mb-8">{instruction}</p>

        {/* Likert Scale with emojis */}
        <div className="flex flex-col gap-2.5">
          {config.likertOptions.map((option) => {
            const isSelected = selectedAnswer === option.value;
            return (
              <button
                key={option.value}
                onClick={() => onAnswer(option.value)}
                className={`
                  relative w-full py-3.5 sm:py-4 px-5 rounded-2xl border-2 text-sm sm:text-base font-bold
                  transition-all duration-200 text-left flex items-center gap-3
                  ${isSelected ? option.color.replace("hover:", "").replace("hover:", "") + " ring-2 ring-offset-0 scale-[1.01]" : option.color}
                `}
              >
                <span className="text-2xl w-10 h-10 flex items-center justify-center flex-shrink-0">
                  {option.emoji}
                </span>
                <span className="flex-1">
                  {locale === "es" ? option.labelES : locale === "it" ? option.labelIT : option.labelEN}
                </span>
                {isSelected && (
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        {!isFirst && (
          <Button variant="ghost" size="md" onClick={onPrev} className="flex-1">
            {getPrevLabel(locale)}
          </Button>
        )}
        {isLast ? (
          <Button
            variant="primary"
            size="md"
            onClick={onSubmit}
            disabled={selectedAnswer === undefined}
            className={isFirst ? "w-full" : "flex-1"}
          >
            See Results
          </Button>
        ) : (
          <Button
            variant="primary"
            size="md"
            onClick={onNext}
            disabled={selectedAnswer === undefined}
            className={isFirst ? "w-full" : "flex-1"}
          >
            {getNextLabel(locale)}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Button>
        )}
      </div>

      {/* Safety note */}
      <p className="text-[10px] text-center text-[#94A3B8] mt-4 font-medium flex items-center justify-center gap-1.5">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189M12 12.75V15m0-2.25v-1.5m0 1.5v1.5m0-2.25v-1.5" />
        </svg>
        No right or wrong answers — answer honestly for best results.
      </p>
    </div>
  );
}

function ResultsView({
  locale,
  config,
  test,
  answers,
  onRetake,
  onShare,
}: {
  locale: Locale;
  config: EngineConfig;
  test: TestDefinition;
  answers: Record<string, number>;
  onRetake: () => void;
  onShare: (platform: string) => void;
}) {
  const result = calculateScore(test, answers);
  const centerX = 100;
  const centerY = 100;
  const radius = 70;
  const sides = result.traits.length;
  const angleStep = (2 * Math.PI) / sides;
  const startAngle = -Math.PI / 2;
  const useRadar = sides >= 3;

  const points = result.traits.map((trait, i) => {
    const angle = startAngle + i * angleStep;
    const value = trait.percentage / 100;
    const x = centerX + radius * value * Math.cos(angle);
    const y = centerY + radius * value * Math.sin(angle);
    return { x, y, label: trait.label, percentage: trait.percentage, color: trait.color, trait: trait.trait };
  });

  const polygonPoints = points.map((p) => `${p.x},${p.y}`).join(" ");

  const topTraits = [...result.traits].sort((a, b) => b.percentage - a.percentage).slice(0, 2);
  const recommendationKey = topTraits[0]?.trait || result.traits[0]?.trait || "O";
  const recommendationText =
    config.recommendations?.[recommendationKey]?.[locale === "es" ? "es" : locale === "it" ? "it" : "en"] ||
    config.recommendations?.[result.traits[0]?.trait]?.en ||
    "Keep exploring your results to understand your unique patterns.";

  return (
    <div className="p-5 sm:p-6">
      <h3 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-2">{config.resultTitle}</h3>
      <p className="text-sm text-[#94A3B8] text-center mb-6 font-medium">{config.resultSubtitle}</p>

      {/* Radar Chart (>=3 traits) or Bars (<3 traits) */}
      {useRadar ? (
        <div className="relative w-full max-w-xs mx-auto mb-6">
          <svg viewBox="0 0 200 200" className="w-full h-auto">
            {/* Grid */}
            {[0.25, 0.5, 0.75, 1].map((level) => (
              <polygon
                key={level}
                points={Array.from({ length: sides }).map((_, i) => {
                  const angle = startAngle + i * angleStep;
                  return `${centerX + radius * level * Math.cos(angle)},${centerY + radius * level * Math.sin(angle)}`;
                }).join(" ")}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
            ))}
            {/* Axes */}
            {points.map((point, i) => (
              <line
                key={i}
                x1={centerX}
                y1={centerY}
                x2={centerX + radius * Math.cos(startAngle + i * angleStep)}
                y2={centerY + radius * Math.sin(startAngle + i * angleStep)}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            ))}
            {/* Data polygon */}
            <polygon
              points={polygonPoints}
              fill="rgba(139,92,246,0.15)"
              stroke="rgba(139,92,246,0.8)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Data points */}
            {points.map((point, i) => (
              <circle key={i} cx={point.x} cy={point.y} r="5" fill={point.color} stroke="#fff" strokeWidth="2" />
            ))}
            {/* Labels */}
            {points.map((point, i) => {
              const labelRadius = radius + 22;
              const angle = startAngle + i * angleStep;
              const x = centerX + labelRadius * Math.cos(angle);
              const y = centerY + labelRadius * Math.sin(angle);
              return (
                <text
                  key={i}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#CBD5E1"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {point.label}
                  <tspan x={x} y={y + 12} fill="#94A3B8" fontSize="9" fontWeight="normal">
                    {point.percentage}%
                  </tspan>
                </text>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="mb-6 space-y-4">
          {result.traits.map((trait) => (
            <div key={trait.trait}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-white">{trait.label}</span>
                <span className="text-sm font-extrabold" style={{ color: trait.color }}>{trait.percentage}%</span>
              </div>
              <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${trait.percentage}%`, backgroundColor: trait.color }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Score Cards - multiline friendly */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
        {result.traits.map((trait) => (
          <div
            key={trait.trait}
            className="rounded-2xl p-3 sm:p-4 text-center border border-white/10 break-words"
            style={{ backgroundColor: `${trait.color}15` }}
          >
            <div className="text-2xl sm:text-3xl font-extrabold leading-none" style={{ color: trait.color }}>
              {trait.percentage}%
            </div>
            <div className="text-[10px] sm:text-xs text-[#CBD5E1] font-bold uppercase tracking-wider mt-1.5 leading-snug">
              {trait.label}
            </div>
          </div>
        ))}
      </div>

      {/* AI Recommendation */}
      <div className="bg-gradient-to-br from-brand-cyan/10 to-brand-purple/10 border border-brand-cyan/20 rounded-2xl p-4 sm:p-5 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🤖</span>
          <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider">{getAITitle(locale)}</span>
        </div>
        <p className="text-sm text-[#CBD5E1] leading-relaxed">{recommendationText}</p>
      </div>

      {/* Share Buttons */}
      <div className="mb-4">
        <p className="text-xs font-bold text-[#94A3B8] text-center mb-3 uppercase tracking-wider">{getShareLabel(locale)}</p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => onShare("twitter")}
            className="w-12 h-12 rounded-full bg-[#1DA1F2]/10 border border-[#1DA1F2]/30 flex items-center justify-center hover:bg-[#1DA1F2]/20 hover:border-[#1DA1F2]/50 transition-all duration-200"
            aria-label="Share on Twitter"
          >
            <svg className="w-5 h-5 text-[#1DA1F2]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </button>
          <button
            onClick={() => onShare("pinterest")}
            className="w-12 h-12 rounded-full bg-brand-pink/10 border border-brand-pink/30 flex items-center justify-center hover:bg-brand-pink/20 hover:border-brand-pink/50 transition-all duration-200"
            aria-label="Share on Pinterest"
          >
            <svg className="w-5 h-5 text-brand-pink" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.654 2.568-.992 3.995-.284 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
            </svg>
          </button>
          <button
            onClick={() => onShare("reddit")}
            className="w-12 h-12 rounded-full bg-brand-orange/10 border border-brand-orange/30 flex items-center justify-center hover:bg-brand-orange/20 hover:border-brand-orange/50 transition-all duration-200"
            aria-label="Share on Reddit"
          >
            <svg className="w-5 h-5 text-brand-orange" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12.075a2.58 2.58 0 00-2.584-2.583c-.647 0-1.232.242-1.696.634-1.598-1.08-3.76-1.76-6.161-1.844l1.036-4.66 3.273.707A1.848 1.848 0 0017.6 4.68a1.848 1.848 0 10-3.696-.024l-3.672-.794a.396.396 0 00-.472.304l-1.165 5.226c-2.454.065-4.665.742-6.292 1.838a2.544 2.544 0 00-1.708-.648A2.58 2.58 0 000 12.075c0 1.01.586 1.879 1.437 2.306-.036.253-.054.512-.054.77 0 3.348 4.284 6.088 9.605 6.088s9.605-2.74 9.605-6.088c0-.258-.018-.517-.054-.77A2.604 2.604 0 0022 12.075z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Retake */}
      <Button variant="secondary" size="md" onClick={onRetake} className="w-full">
        {getRetakeLabel(locale)}
      </Button>
    </div>
  );
}