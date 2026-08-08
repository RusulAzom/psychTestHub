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

export interface RawScores {
  O: number;
  C: number;
  E: number;
  A: number;
  N: number;
}

export interface PercentageScores {
  O: number;
  C: number;
  E: number;
  A: number;
  N: number;
}

export interface TraitResult {
  trait: string;
  label: string;
  score: number;
  percentage: number;
  color: string;
}

export interface ScoringResult {
  raw: RawScores;
  percentages: PercentageScores;
  traits: TraitResult[];
}

const TRAIT_LABELS: Record<string, { en: string; es: string; it: string }> = {
  O: { en: "Openness", es: "Apertura", it: "Apertura" },
  C: { en: "Conscientiousness", es: "Responsabilidad", it: "Coscienziosità" },
  E: { en: "Extraversion", es: "Extraversión", it: "Estroversione" },
  A: { en: "Agreeableness", es: "Amabilidad", it: "Amicalità" },
  N: { en: "Neuroticism", es: "Neuroticismo", it: "Nevroticismo" },
};

const TRAIT_COLORS: Record<string, string> = {
  O: "#06B6D4",
  C: "#8B5CF6",
  E: "#EC4899",
  A: "#10B981",
  N: "#F59E0B",
};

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

export function calculateScore(
  test: TestDefinition,
  answers: Record<string, number>
): ScoringResult {
  const raw: RawScores = { O: 0, C: 0, E: 0, A: 0, N: 0 };

  const traitCounts: Record<string, number> = { O: 0, C: 0, E: 0, A: 0, N: 0 };

  for (const question of test.questions) {
    const userValue = answers[question.id];
    if (userValue === undefined || userValue === null) continue;

    let score = userValue;
    if (question.reverse) {
      score = 6 - userValue;
    }

    if (raw[question.trait as keyof RawScores] !== undefined) {
      raw[question.trait as keyof RawScores] += score;
      traitCounts[question.trait]++;
    }
  }

  const maxPossiblePerTrait = 5 * 10;
  const percentages: PercentageScores = {
    O: Math.round((raw.O / maxPossiblePerTrait) * 100),
    C: Math.round((raw.C / maxPossiblePerTrait) * 100),
    E: Math.round((raw.E / maxPossiblePerTrait) * 100),
    A: Math.round((raw.A / maxPossiblePerTrait) * 100),
    N: Math.round((raw.N / maxPossiblePerTrait) * 100),
  };

  const traits: TraitResult[] = ["O", "C", "E", "A", "N"].map((trait) => ({
    trait,
    label: getTraitLabel(trait, "en"),
    score: raw[trait as keyof RawScores],
    percentage: percentages[trait as keyof PercentageScores],
    color: TRAIT_COLORS[trait],
  }));

  return { raw, percentages, traits };
}
