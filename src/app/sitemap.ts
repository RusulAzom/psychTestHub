import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { psychologyTests } from "@/data/tests";
import { getAllArticles } from "@/lib/articles";

const BASE_URL = "https://psych-test-hub.vercel.app";
const APP_DIRECTORY = path.join(process.cwd(), "src", "app");

function getLastModified(routeFile: string): Date {
  return fs.statSync(path.join(APP_DIRECTORY, routeFile)).mtime;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: getLastModified("page.tsx"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/test`,
      lastModified: getLastModified(path.join("test", "page.tsx")),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: getLastModified(path.join("blog", "page.tsx")),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: new Date(article.timestamp),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const testRoutes: MetadataRoute.Sitemap = psychologyTests
    .filter((test) =>
      fs.existsSync(path.join(APP_DIRECTORY, "test", test.slug, "page.tsx"))
    )
    .map((test) => ({
      url: `${BASE_URL}/test/${test.slug}`,
      lastModified: getLastModified(
        path.join("test", test.slug, "page.tsx")
      ),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...testRoutes, ...articleRoutes];
}