export interface PsychologyTest {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: "personality" | "relationships" | "mindDark" | "careerWellness";
  questionCount: number;
  durationMinutes: number;
  isPopular?: boolean;
  isTrending?: boolean;
  scientificBasis: string;
  viralTag: string;
}

export const psychologyTests: PsychologyTest[] = [
  {
    id: "big-five",
    slug: "big-five",
    title: "Big Five Personality Test",
    subtitle: "OCEAN Model",
    description: "Measure your Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism. The gold standard of scientific personality assessments.",
    category: "personality",
    questionCount: 50,
    durationMinutes: 8,
    isPopular: true,
    scientificBasis: "Goldberg's IPIP-50 (1999)",
    viralTag: "#BigFive",
  },
  {
    id: "attachment-style",
    slug: "attachment-style",
    title: "Attachment Style Test",
    subtitle: "ECR-R Model",
    description: "Discover whether you have a Secure, Anxious, Avoidant, or Fearful attachment style in relationships. Highly viral on social media.",
    category: "relationships",
    questionCount: 36,
    durationMinutes: 6,
    isTrending: true,
    scientificBasis: "Fraley, Waller, and Brennan (2000)",
    viralTag: "#AttachmentStyle",
  },
  {
    id: "dark-triad",
    slug: "dark-triad",
    title: "Dark Triad Assessment",
    subtitle: "SD3 Scale",
    description: "Explore the dark side of your personality by measuring traits of Narcissism, Machiavellianism, and Psychopathy. High-engagement screener.",
    category: "mindDark",
    questionCount: 27,
    durationMinutes: 5,
    isTrending: false,
    scientificBasis: "Jones and Paulhus Short Dark Triad (2014)",
    viralTag: "#DarkTriad",
  },
  {
    id: "anxiety-gad7",
    slug: "anxiety-gad7",
    title: "Anxiety Self-Screener",
    subtitle: "GAD-7 Scale",
    description: "A clinically validated self-assessment tool used by medical professionals to measure generalized anxiety levels over the past two weeks.",
    category: "careerWellness",
    questionCount: 7,
    durationMinutes: 3,
    isPopular: false,
    scientificBasis: "Spitzer et al. GAD-7 (2006)",
    viralTag: "#MentalHealth",
  }
];
