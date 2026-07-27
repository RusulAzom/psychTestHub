# PROJECT-FULL-DETAILS.MD

This document outlines the comprehensive roadmap, technical architecture, and growth strategy for **PsychTest Hub**.

---

## 1. Project Overview
*   **Mission:** To provide scientifically validated, accessible psychology tests to a global audience to help them "discover themselves".
*   **90-Day Goal:** Reach **10,000 monthly visitors** and generate **$250–$300/month** in revenue.
*   **Target Markets:** USA and Europe (specifically focusing on **English, Spanish, and Italian** speaking regions).
*   **Unique Selling Proposition (USP):** 
    *   **3 Languages:** Native support for EN, ES, and IT.
    *   **No Signup:** Instant access with no email required.
    *   **Mobile-First:** An app-like experience optimized for high-speed interaction.

---

## 2. Core Features
*   **Multi-Language Engine:** A manual i18n implementation (not using `next-i18n`) to manage content across three languages.
*   **Test Engine (Modal-Based):** 
    *   One question at a time to prevent fatigue.
    *   **Visual progress bar** and "auto-save" status via `localStorage`.
    *   **Likert Scale** input (5-point scale from Strongly Disagree to Strongly Agree).
*   **Dynamic Results Dashboard:** 
    *   Instant score calculation including **reverse-scoring logic** (e.g., `6 - value`).
    *   Visual charts (Radar/Bar) showing trait breakdowns (e.g., OCEAN scores).
    *   Personalized insights and **actionable tips**.
*   **Viral Sharing:** Integrated sharing buttons for TikTok, Reddit, and Pinterest to leverage the "viral nature" of personality results.

---

## 3. Developing Approach (Technical Stack)
The project follows a modern, serverless architecture designed for SEO and speed:
*   **Framework:** **Next.js 14** with App Router.
*   **Styling:** **TailwindCSS** for responsive, mobile-first design.
*   **State Management:** React `useState` combined with `localStorage` for session persistence (No database required for v1.0).
*   **Deployment:** **Vercel** for global edge delivery.
*   **Data Structure:** All test content and logic are centralized in `/data/psychologyData.js` using a specific JSON format for easy scaling.

---

## 4. Content & Test Pipeline
The strategy focuses on high-demand, research-backed tests with public-domain validity.
*   **Launch Phase (Weeks 1-4):**
    1.  **Big Five (IPIP-50):** The primary SEO traffic driver.
    2.  **Attachment Style (ECR-R):** The most viral test for social media.
    3.  **Dark Triad:** High engagement on Reddit/Twitter/TikTok.
*   **Expansion Phase (Weeks 5-12):**
    *   Anxiety (GAD-7) and Depression (PHQ-9) screeners (High RPM).
    *   ADHD Self-Assessment (ASRS) and Love Language.

---

## 5. Marketing & Growth Playbook
To bypass high SEO competition in the English market, the project focuses on **Spanish and Italian markets** and social signals.
*   **Pinterest Strategy:** Post 9 pins per week (3 per test across 3 languages) using high-contrast "Dark BG + Brain icon" designs.
*   **Quora Strategy:** Answer 2 questions daily (1 EN, 1 ES) using templates that define the test and provide a soft CTA.
*   **Reddit Strategy:** Weekly posts in self-improvement subreddits using a "90% value, 10% link" rule.

---

## 6. Monetization Strategy
The goal is a **$8–$15 RPM** targeting high-value US/EU traffic.
*   **Display Ads:** Integration with AdSense or Mediavine once traffic thresholds are met.
*   **Premium PDF Reports:** Upselling a detailed 15-page "Full Result Report" for **$7–$19**.
*   **Email Marketing:** Capturing emails post-test to sell digital products like "30-Day Emotional Regulation Workbooks".

---

## 7. Compliance & Risk Management
*   **Medical Disclaimer:** Every result page must state: *"For educational purposes only. Not a medical diagnosis"*.
*   **Privacy & Legal:** Implementation of **GDPR (Europe)** cookie banners and **COPPA (USA)** data policies.
*   **Scientific Integrity:** Use of established research papers (e.g., Goldberg 1999) with proper attribution to build trust.