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
  AN: { en: "Attachment Anxiety", es: "Ansiedad de Apego", it: "Ansia di Attaccamento" },
  AV: { en: "Attachment Avoidance", es: "Evitación de Apego", it: "Evitamento di Attaccamento" },
  GAD: { en: "Anxiety", es: "Ansiedad", it: "Ansia" },
  WORDS: { en: "Words of Affirmation", es: "Palabras de Afirmación", it: "Parole di Conferma" },
  TIME: { en: "Quality Time", es: "Tiempo de Calidad", it: "Tempo di Qualità" },
  GIFTS: { en: "Gifts", es: "Regalos", it: "Regali" },
  ACTS: { en: "Acts of Service", es: "Actos de Servicio", it: "Gesti di Servizio" },
  TOUCH: { en: "Physical Touch", es: "Contacto Físico", it: "Contatto Fisico" },
  NARCISSISM: { en: "Narcissism", es: "Narcisismo", it: "Narcisismo" },
  MACHIAVELLIANISM: { en: "Machiavellianism", es: "Machiavelismo", it: "Machiavellismo" },
  PSYCHOPATHY: { en: "Psychopathy", es: "Psicopatía", it: "Psicopatia" },
  PHQ: { en: "Depression", es: "Depresión", it: "Depressione" },
  STRESS: { en: "Perceived Stress", es: "Estrés Percibido", it: "Stress Percepito" },
  NUM: { en: "Numerical", es: "Numérico", it: "Numerico" },
  VER: { en: "Verbal", es: "Verbal", it: "Verbale" },
  LOG: { en: "Logical", es: "Lógico", it: "Logico" },
  RIASEC_R: { en: "Realistic", es: "Realista", it: "Realistico" },
  RIASEC_I: { en: "Investigative", es: "Investigador", it: "Investigativo" },
  RIASEC_A: { en: "Artistic", es: "Artístico", it: "Artistico" },
  RIASEC_S: { en: "Social", es: "Social", it: "Sociale" },
  RIASEC_E: { en: "Enterprising", es: "Emprendedor", it: "Intraprendente" },
  RIASEC_C: { en: "Conventional", es: "Convencional", it: "Convenzionale" },
  ESTEEM: { en: "Self-Esteem", es: "Autoestima", it: "Autostima" },
  PERCEIVE: { en: "Perceiving", es: "Percibir", it: "Percepire" },
  UNDERSTAND: { en: "Understanding", es: "Comprender", it: "Comprendere" },
  MANAGE: { en: "Managing", es: "Gestionar", it: "Gestire" },
  RELATE: { en: "Relating", es: "Relacionar", it: "Relazionare" },
  EXPRESS: { en: "Expressing", es: "Expresar", it: "Esprimere" },
  LISTEN: { en: "Listening", es: "Escuchar", it: "Ascoltare" },
  RESOLVE: { en: "Resolving", es: "Resolver", it: "Risolvere" },
  ADAPT: { en: "Adapting", es: "Adaptar", it: "Adattare" },
  RESILIENCE: { en: "Resilience", es: "Resiliencia", it: "Resilienza" },
  DIVERGENT: { en: "Divergent Thinking", es: "Pensamiento Divergente", it: "Pensiero Divergente" },
  ORIGINAL: { en: "Originality", es: "Originalidad", it: "Originalità" },
  IDEATION: { en: "Ideation", es: "Ideación", it: "Ideazione" },
};

const TRAIT_COLORS: Record<string, string> = {
  O: "#06B6D4",
  C: "#8B5CF6",
  E: "#EC4899",
  A: "#10B981",
  N: "#F59E0B",
  IN: "#06B6D4",
  HY: "#F59E0B",
  AN: "#EC4899",
  AV: "#8B5CF6",
  GAD: "#8B5CF6",
  WORDS: "#EC4899",
  TIME: "#06B6D4",
  GIFTS: "#F59E0B",
  ACTS: "#10B981",
  TOUCH: "#8B5CF6",
  NARCISSISM: "#8B5CF6",
  MACHIAVELLIANISM: "#10B981",
  PSYCHOPATHY: "#F59E0B",
  PHQ: "#06B6D4",
  STRESS: "#F59E0B",
  NUM: "#06B6D4",
  VER: "#8B5CF6",
  LOG: "#10B981",
  RIASEC_R: "#EF4444",
  RIASEC_I: "#06B6D4",
  RIASEC_A: "#8B5CF6",
  RIASEC_S: "#10B981",
  RIASEC_E: "#F59E0B",
  RIASEC_C: "#EC4899",
  ESTEEM: "#10B981",
  PERCEIVE: "#06B6D4",
  UNDERSTAND: "#8B5CF6",
  MANAGE: "#F59E0B",
  RELATE: "#EC4899",
  EXPRESS: "#06B6D4",
  LISTEN: "#8B5CF6",
  RESOLVE: "#10B981",
  ADAPT: "#F59E0B",
  RESILIENCE: "#10B981",
  DIVERGENT: "#06B6D4",
  ORIGINAL: "#8B5CF6",
  IDEATION: "#F59E0B",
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