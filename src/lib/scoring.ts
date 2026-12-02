export interface Question {
  id: string;
  trait: string;
  reverse: boolean;
  textEN: string;
  textES: string;
  textIT: string;
}

export interface TestDefinition {
  id: string;
  parentId: string;
  name: string;
  nameBN: string;
  nameES: string;
  nameIT: string;
  totalQuestions: number;
  time: string;
  source: string;
  description: string;
  questions: Question[];
}

export type Locale = "en" | "es" | "it";

export type ScoreMap = Record<string, number>;

export interface TraitResult {
  trait: string;
  label: string;
  score: number;
  percentage: number;
  color: string;
}

export interface ScoringResult {
  raw: ScoreMap;
  percentages: ScoreMap;
  traits: TraitResult[];
}

const TRAIT_LABELS: Record<string, { en: string; es: string; it: string }> = {
  O: { en: "Openness", es: "Apertura", it: "Apertura" },
  C: { en: "Conscientiousness", es: "Responsabilidad", it: "Coscienziosità" },
  E: { en: "Extraversion", es: "Extraversión", it: "Estroversione" },
  A: { en: "Agreeableness", es: "Amabilidad", it: "Amicalità" },
  N: { en: "Neuroticism", es: "Neuroticismo", it: "Nevroticismo" },
  IN: { en: "Inattention", es: "Inatención", it: "Disattenzione" },
  HY: { en: "Hyperactivity", es: "Hiperactividad", it: "Iperattività" },
};

const TRAIT_COLORS: Record<string, string> = {
  O: "#06B6D4",
  C: "#8B5CF6",
  E: "#EC4899",
  A: "#10B981",
  N: "#F59E0B",
  IN: "#06B6D4",
  HY: "#F59E0B",
};

const LIKERT_MAX = 5;

export function getQuestionText(question: Question, locale: Locale): string {
  switch (locale) {
    case "es":
      return question.textES;
    case "it":
      return question.textIT;
    default:
      return question.textEN;
  }
}

export function getTestName(test: TestDefinition, locale: Locale): string {
  switch (locale) {
    case "es":
      return test.nameES;
    case "it":
      return test.nameIT;
    default:
      return test.name;
  }
}

export function getTraitLabel(trait: string, locale: Locale): string {
  const labels = TRAIT_LABELS[trait];
  if (!labels) return trait;
  switch (locale) {
    case "es":
      return labels.es;
    case "it":
      return labels.it;
    default:
      return labels.en;
  }
}

export function getTraitColor(trait: string): string {
  return TRAIT_COLORS[trait] || "#8B5CF6";
}

export function calculateScore(
  test: TestDefinition,
  answers: Record<string, number>
): ScoringResult {
  const raw: ScoreMap = {};
  const traitCounts: ScoreMap = {};

  for (const question of test.questions) {
    const userValue = answers[question.id];
    if (userValue === undefined || userValue === null) continue;

    let score = userValue;
    if (question.reverse) {
      score = LIKERT_MAX + 1 - userValue;
    }

    if (raw[question.trait] === undefined) {
      raw[question.trait] = 0;
      traitCounts[question.trait] = 0;
    }
    raw[question.trait] += score;
    traitCounts[question.trait] += 1;
  }

  const percentages: ScoreMap = {};
  for (const trait of Object.keys(raw)) {
    const maxPossible = LIKERT_MAX * (traitCounts[trait] || 1);
    percentages[trait] = Math.round((raw[trait] / maxPossible) * 100);
  }

  const knownOrder = Object.keys(TRAIT_LABELS).filter((t) => raw[t] !== undefined);
  const extraOrder = Object.keys(raw).filter((t) => !knownOrder.includes(t));
  const orderedTraits = [...knownOrder, ...extraOrder];

  const traits: TraitResult[] = orderedTraits.map((trait) => ({
    trait,
    label: getTraitLabel(trait, "en"),
    score: raw[trait],
    percentage: percentages[trait],
    color: getTraitColor(trait),
  }));

  return { raw, percentages, traits };
}