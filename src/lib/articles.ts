import fs from "fs";
import path from "path";

export interface BlogArticleMeta {
  slug: string;
  fileName: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  date: string;
  timestamp: number;
  author: string;
  primary_test_name: string;
  primary_test_url: string;
  scientific_model: string;
}

export interface BlogArticle extends BlogArticleMeta {
  hook: string;
  contentHtml: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "articles");

const META_KEYS = [
  "title",
  "slug",
  "description",
  "category",
  "primary_test_name",
  "primary_test_url",
  "scientific_model",
  "primary_keyword",
  "secondary_keywords",
  "reading_time",
  "date",
  "author",
];

const META_REGEX = new RegExp(`^\\s*(${META_KEYS.join("|")})\\s*:`, "i");

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatMarkdownInline(value: string): string {
  let output = escapeHtml(value);

  output = output.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_match, text: string, href: string) =>
      `<a href="${href}" class="text-[#22D3EE] font-semibold underline-offset-2 hover:underline">${text}</a>`
  );
  output = output.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong class="text-white font-bold">$1</strong>'
  );
  output = output.replace(
    /(^|[^*])\*([^*\n]+)\*/g,
    "$1<em>$2</em>"
  );

  return output;
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];

  let listType: "ul" | "ol" | null = null;
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${formatMarkdownInline(paragraph.join(" "))}</p>`);
    paragraph = [];
  };

  const closeList = () => {
    if (!listType) return;
    html.push(`</${listType}>`);
    listType = null;
  };

  const openList = (type: "ul" | "ol") => {
    if (listType === type) return;
    closeList();
    html.push(`<${type} class="my-4 space-y-2 pl-5 ${type === "ul" ? "list-disc" : "list-decimal"}">`);
    listType = type;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      closeList();
      continue;
    }

    if (/^---+$/.test(line)) {
      flushParagraph();
      closeList();
      html.push('<hr class="my-8 border-white/10" />');
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = Math.max(2, Math.min(heading[1].length, 4));
      const tag = `h${level}`;
      const classes: Record<number, string> = {
        2: "mt-10 mb-3 text-2xl font-extrabold text-white tracking-tight",
        3: "mt-7 mb-2 text-xl font-bold text-white",
        4: "mt-6 mb-2 text-lg font-bold text-white",
      };
      html.push(`<${tag} class="${classes[level] ?? classes[4]}">${formatMarkdownInline(heading[2])}</${tag}>`);
      continue;
    }

    if (line.startsWith(">")) {
      flushParagraph();
      closeList();
      const quote = line.replace(/^>\s?/, "");
      html.push(
        `<blockquote class="my-6 rounded-2xl border-l-4 border-[#06B6D4] bg-white/5 px-5 py-4 text-[#CBD5E1]">${formatMarkdownInline(quote)}</blockquote>`
      );
      continue;
    }

    const unordered = line.match(/^[-*+]\s+(.*)$/);
    if (unordered) {
      flushParagraph();
      openList("ul");
      html.push(`<li class="leading-relaxed">${formatMarkdownInline(unordered[1])}</li>`);
      continue;
    }

    const ordered = line.match(/^\d+\.\s+(.*)$/);
    if (ordered) {
      flushParagraph();
      openList("ol");
      html.push(`<li class="leading-relaxed">${formatMarkdownInline(ordered[1])}</li>`);
      continue;
    }

    paragraph.push(line);
  }

  flushParagraph();
  closeList();

  return html.join("\n");
}

function stripMarkdown(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function humanizeSlug(slug: string): string {
  return slug
    .replace(/-article$/i, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function extractField(text: string, key: string): string {
  const regex = new RegExp(`^\\s*${key}\\s*:\\s*"?([^"\\n]+)"?\\s*$`, "im");
  const match = text.match(regex);
  if (!match) return "";
  return match[1].trim().replace(/["']+$/, "").trim();
}

function extractTitle(text: string, slug: string): string {
  const metaTitle = extractField(text, "title");
  if (metaTitle) return metaTitle;
  const match = text.match(/^#\s+(.+)$/m);
  if (match) return match[1].trim();
  return humanizeSlug(slug);
}

function extractHookAndContent(text: string): { hook: string; body: string } {
  const lines = text.replace(/\r\n/g, "\n").split("\n");

  let hookStart = -1;
  for (let i = 0; i < lines.length; i += 1) {
    if (/Hook\s*&\s*Empathy\s*Lead/i.test(lines[i])) {
      hookStart = i;
      break;
    }
  }

  let hook = "";
  let hookEnd = hookStart;

  if (hookStart !== -1) {
    let index = hookStart + 1;
    while (index < lines.length && !lines[index].trim()) index += 1;

    const parts: string[] = [];
    for (; index < lines.length; index += 1) {
      const line = lines[index].trim();
      if (!line) {
        if (parts.length) break;
        continue;
      }
      if (/^#/.test(line) || /^---+$/.test(line) || META_REGEX.test(line)) break;
      parts.push(line);
    }

    hook = parts.join(" ");
    hookEnd = index;
  }

  const bodyLines: string[] = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (hookStart !== -1 && i >= hookStart && i < hookEnd) continue;

    const line = lines[i];
    const trimmed = line.trim();

    if (META_REGEX.test(trimmed)) continue;
    if (/^#\s+/.test(trimmed)) continue;

    bodyLines.push(line);
  }

  return { hook, body: bodyLines.join("\n") };
}

function extractDescription(text: string, hook: string): string {
  const metaDescription = extractField(text, "description");
  let candidate = metaDescription || hook;

  if (!candidate) {
    const lines = text.replace(/\r\n/g, "\n").split("\n");
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (/^#/.test(line) || /^---+$/.test(line)) continue;
      if (/^[-*+]\s/.test(line) || /^\d+\.\s/.test(line) || /^>/.test(line)) continue;
      if (META_REGEX.test(line)) continue;
      if (/^\*\*.*\*\*:?$/.test(line)) continue;
      candidate = line;
      break;
    }
  }

  const clean = stripMarkdown(candidate);
  if (clean.length <= 180) return clean;

  const truncated = clean.slice(0, 177);
  return `${truncated.replace(/\s+\S*$/, "")}...`;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getMarkdownFiles(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];

  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => file.toLowerCase().endsWith(".md"))
    .sort();
}

function buildArticle(fileName: string): BlogArticle {
  const filePath = path.join(ARTICLES_DIR, fileName);
  const text = fs.readFileSync(filePath, "utf-8");
  const slug = path.basename(fileName, path.extname(fileName));
  const stats = fs.statSync(filePath);

  const { hook, body } = extractHookAndContent(text);
  const title = extractTitle(text, slug);
  const category = extractField(text, "category") || "Psychology";
  const readTimeValue = extractField(text, "reading_time");
  const wordCount = body.split(/\s+/).filter(Boolean).length;
  const readTime = readTimeValue || `${Math.max(1, Math.round(wordCount / 220))} min read`;

  const metaDate = extractField(text, "date");
  const parsedDate = metaDate ? new Date(metaDate) : stats.mtime;
  const dateValue = Number.isNaN(parsedDate.getTime()) ? stats.mtime : parsedDate;

  return {
    slug,
    fileName,
    title,
    description: extractDescription(text, hook),
    category,
    readTime,
    date: formatDate(dateValue),
    timestamp: dateValue.getTime(),
    author: extractField(text, "author") || "PsychTestHub Content Team",
    primary_test_name: extractField(text, "primary_test_name") || title,
    primary_test_url: extractField(text, "primary_test_url") || "/test",
    scientific_model: extractField(text, "scientific_model") || "Psychological Science",
    hook: stripMarkdown(hook),
    contentHtml: markdownToHtml(body),
  };
}

export function getAllArticles(): BlogArticleMeta[] {
  return getMarkdownFiles()
    .map((fileName) => {
      const article = buildArticle(fileName);
      return {
        slug: article.slug,
        fileName: article.fileName,
        title: article.title,
        description: article.description,
        category: article.category,
        readTime: article.readTime,
        date: article.date,
        timestamp: article.timestamp,
        author: article.author,
        primary_test_name: article.primary_test_name,
        primary_test_url: article.primary_test_url,
        scientific_model: article.scientific_model,
      };
    })
    .sort((a, b) => b.timestamp - a.timestamp);
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  const decodedSlug = decodeURIComponent(slug);
  const fileName = `${decodedSlug}.md`;

  if (!getMarkdownFiles().includes(fileName)) return undefined;

  return buildArticle(fileName);
}
