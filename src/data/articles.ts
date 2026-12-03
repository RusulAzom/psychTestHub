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
  primary_test_name: string;
  primary_test_url: string;
  scientific_model: string;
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
    primary_test_name: "Attachment Style",
    primary_test_url: "/test/attachment-style",
    scientific_model: "ECR-R Model",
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
    primary_test_name: "Big Five Personality",
    primary_test_url: "/test/big-five",
    scientific_model: "OCEAN Model (IPIP-50)",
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
    primary_test_name: "Dark Triad",
    primary_test_url: "/test/dark-triad",
    scientific_model: "SD3 Scale",
  },
  {
    id: "discover-your-attachment-style",
    slug: "discover-your-attachment-style",
    title: "Discover Your Attachment Style: A Scientific Guide to Understanding Relationship Patterns",
    description: "A scientific guide to understanding attachment styles, their impact on relationships, and how to take the free PsychTestHub assessment for personal insights.",
    category: "Relationships",
    readTime: "7 min read",
    date: "December 4, 2026",
    author: "PsychTestHub Content Team",
    primary_test_name: "Attachment Style",
    primary_test_url: "/test/attachment-style",
    scientific_model: "ECR-R Model",
  },
];
