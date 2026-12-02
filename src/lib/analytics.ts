type DataLayerEntry = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEntry[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export interface TestStartParams {
  testId: string;
  testName?: string;
  category?: string;
}

export interface TestCompleteParams {
  testId: string;
  testName?: string;
  category?: string;
  durationSeconds?: number;
  scores?: Record<string, number>;
}

function pushDataLayer(event: string, payload: Record<string, unknown>): void {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...payload });
  } catch {
    // dataLayer unavailable (ad-blocker / privacy mode)
  }
}

function callGtag(event: string, payload: Record<string, unknown>): void {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, payload);
    }
  } catch {
    // gtag not ready yet
  }
}

function callFbq(event: string, payload: Record<string, unknown>): void {
  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", event, payload);
    }
  } catch {
    // Meta Pixel not ready yet
  }
}

export function trackTestStart({ testId, testName, category }: TestStartParams): void {
  if (typeof window === "undefined") return;
  const payload = { test_id: testId, test_name: testName, category };
  pushDataLayer("test_start", payload);
  callGtag("test_start", payload);
  callFbq("TestStart", { test_id: testId });
}

export function trackTestComplete({
  testId,
  testName,
  category,
  durationSeconds,
  scores,
}: TestCompleteParams): void {
  if (typeof window === "undefined") return;
  const payload = {
    test_id: testId,
    test_name: testName,
    category,
    duration_seconds: durationSeconds,
    scores,
  };
  pushDataLayer("test_complete", payload);
  callGtag("test_complete", payload);
  callFbq("TestComplete", { test_id: testId });
}

export function trackPageView(url?: string): void {
  if (typeof window === "undefined") return;
  const pagePath = url || window.location.pathname;
  pushDataLayer("page_view", { page_path: pagePath });
  callGtag("page_view", { page_path: pagePath });
  callFbq("PageView", {});
}