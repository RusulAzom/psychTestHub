"use client";

import { useEffect, useState } from "react";

const CONSENT_STORAGE_KEY = "psychtesthub-cookie-consent";

type ConsentChoice = "accepted" | "rejected";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(window.localStorage.getItem(CONSENT_STORAGE_KEY) === null);
  }, []);

  const saveConsent = (choice: ConsentChoice) => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    window.dispatchEvent(new Event("psychtesthub-consent-change"));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-labelledby="cookie-consent-title"
      className="fixed bottom-20 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-white/10 bg-[#111827]/95 p-5 text-white shadow-2xl backdrop-blur-xl md:bottom-6 md:left-6 md:right-auto md:w-[min(42rem,calc(100vw-12rem))] md:translate-x-0"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 id="cookie-consent-title" className="text-base font-bold text-white">
            Your privacy matters
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
            Essential storage supports core site features. Choose whether to allow
            optional cookies; your choice is saved in this browser.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => saveConsent("rejected")}
            className="rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            Reject optional
          </button>
          <button
            type="button"
            onClick={() => saveConsent("accepted")}
            className="rounded-full gradient-primary px-4 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            Accept all
          </button>
        </div>
      </div>
    </aside>
  );
}