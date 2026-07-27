This document provides a detailed frontend design guideline for the **Single Test Page**, covering both the initial **Test Opening (Preview)** state and the **Core Questionnaire** state. 

These guidelines are based on the mobile-first, app-like visual language established in the provided UI mockups.

***

# Single-Test-Guideline.MD

## 1. Overview
The single test page is a dynamic interface that transitions between two primary states:
1.  **Opening Preview:** Pre-test landing state to drive conversions.
2.  **Core Questionnaire:** The active testing environment.

## 2. State 1: Opening Preview (The Landing)
The goal of this state is to provide context, establish scientific credibility, and encourage the user to click "Start Test Now".

### A. Hero Section (Visual Hook)
*   **Background:** High-quality profile silhouette with a glowing "neural network" brain.
*   **Header Content:** 
    *   **Badge:** "Most Popular" or "Trending" tag in a soft purple bubble.
    *   **Title:** Bold H1 (e.g., Big Five Personality Test (OCEAN)).
    *   **Subtitle:** 1-2 sentences describing what the user will discover.
*   **Quick Stats Row:** Three icons with labels:
    1.  Clock Icon: Average time (e.g., 10 min).
    2.  Checklist Icon: Question count (e.g., 60 Questions).
    3.  Gift/Lock Icon: "100% Free / No Sign up".
*   **Primary CTA:** Large gradient button "Start Test Now" with a lightning bolt icon. 
*   **Social Proof:** Small avatar group with text: "Join 500K+ people who've already taken this test".

### B. "What You'll Discover" Section
*   **Layout:** 4-item grid (2x2 on mobile, 1x4 on desktop).
*   **Elements:** Each item includes a colored icon (Purple Brain, Teal Heart, Pink Chart, Green Star) and a brief value proposition.

### C. "About This Test" & Results Preview
*   **Text Content:** Detailed explanation of the test’s scientific validity.
*   **Feature Tags:** Small, pill-shaped tags (e.g., "Research-based", "Instant Results").
*   **Results Checklist:** A "You'll get your results instantly" box with green checkmarks and a mini-chart graphic to build anticipation.

---

## 3. State 2: Core Questionnaire (The Test)
Once the test starts, the UI shifts to a "distraction-free" mode focused entirely on the questions.

### A. Header & Progress Tracking
*   **Top Nav:** Back arrow to return to preview, Logo, and Language Switcher.
*   **Progress Bar:** A thin, vibrant purple/teal bar at the top of the viewport.
*   **Status Indicators:** 
    *   "Question X of Y" text.
    *   "% Complete" text.
    *   **Auto-Save Toast:** A soft green "Your progress is saved" badge.

### B. The Question Card
*   **Iconography:** Central purple brain icon to maintain brand identity.
*   **Question Text:** Large, centered bold statement (e.g., "I see myself as someone who is talkative.").
*   **Instruction:** Subtle text: "Select the option that best describes you.".

### C. Likert Scale (Answer Buttons)
*   **Layout:** A vertical stack of 5 large, rounded buttons.
*   **Color-Coding (Top to Bottom):** 
    *   **Strongly Disagree:** Soft Red/Pink icon and background.
    *   **Disagree:** Soft Orange.
    *   **Neutral:** Soft Yellow.
    *   **Agree:** Soft Light Green.
    *   **Strongly Agree:** Soft Teal/Cyan.
*   **Interaction:** On hover/tap, the button border should thicken or glow.

### D. Controls & Footer
*   **Navigation Buttons:** "Previous" (Ghost button) and "Next" (Gradient button with arrow).
*   **Auto-Advance:** A toggle switch for "Auto-advance" located at the bottom right.
*   **Safety Disclaimer:** "There are no right or wrong answers" light-gray text with a lightbulb icon.

---

## 4. Global Responsive Rules
*   **Padding:** Use 16px horizontal padding on mobile, increasing to 40px+ on desktop for the card container.
*   **Card Width:** On desktop, the central question card should be constrained to a max-width (approx. 700px-800px) to prevent eye strain.
*   **Footer Disclaimer:** The "Educational purposes only. Not a medical diagnosis" disclaimer remains sticky or at the bottom of the scroll on both states.
*   **Transitions:** Use smooth fade-in/out transitions when moving between questions to enhance the "app" feel.