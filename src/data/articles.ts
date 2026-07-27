export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  imageUrl?: string;
}

export const articles: Article[] = [
  {
    id: "understanding-attachment-styles",
    slug: "understanding-attachment-styles",
    title: "How Attachment Styles Affect Your Adult Relationships",
    description: "Learn how early childhood experiences shape your emotional triggers, intimacy thresholds, and patterns in romantic partnerships.",
    category: "Relationships",
    readTime: "6 min read",
    date: "July 24, 2026",
    author: "Dr. Evelyn Carter",
  },
  {
    id: "science-of-big-five",
    slug: "science-of-big-five",
    title: "Why the Big Five (OCEAN) is the Gold Standard in Psychology",
    description: "Unlike MBTI, the Big Five is highly reliable and backed by decades of empirical research. Discover how psychologists measure personality traits.",
    category: "Personality",
    readTime: "8 min read",
    date: "July 20, 2026",
    author: "Prof. Thomas Lin",
  },
  {
    id: "dark-triad-in-office",
    slug: "dark-triad-in-office",
    title: "Spotting Dark Triad Traits in the Workplace",
    description: "How to identify and protect yourself from Narcissism, Machiavellianism, and Psychopathy in professional corporate environments.",
    category: "Mind & Behavior",
    readTime: "5 min read",
    date: "July 15, 2026",
    author: "Dr. Evelyn Carter",
  }
];
