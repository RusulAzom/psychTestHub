import type { MetadataRoute } from "next";
import { psychologyTests } from "@/data/tests";
import { getAllArticles } from "@/lib/articles";

const BASE_URL = "https://psych-test-hub.vercel.app";

// Only tests that have a real page under src/app/test/<slug> are listed,
// so the sitemap never points at placeholder/404 URLs.
const IMPLEMENTED_TEST_SLUGS = new Set(["big-five", "adhd", "attachment-style", "anxiety-gad7", "love-language", "dark-triad", "depression", "stress", "iq", "career", "self-esteem", "emotional-intelligence", "communication", "resilience", "creativity"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/test`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const testRoutes: MetadataRoute.Sitemap = psychologyTests
    .filter((test) => IMPLEMENTED_TEST_SLUGS.has(test.slug))
    .map((test) => ({
      url: `${BASE_URL}/test/${test.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...testRoutes, ...articleRoutes];
}