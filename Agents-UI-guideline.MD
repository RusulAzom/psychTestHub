This document provides a comprehensive frontend design guideline for **PsychTest Hub**, based on the established visual identity and user interface requirements.

***

# Agents-UI-guideline.MD

## 1. Core Design Philosophy
*   **Mobile-First Approach:** All components must be designed for mobile screens first, then scaled and reflowed for desktop.
*   **Element Consistency:** Use the exact same UI components across all platforms. Content must remain identical; only size, spacing, and layout orientation should change based on the viewport.
*   **Aesthetic:** Clean, modern, "Medical-Tech" feel. Use rounded corners (approx. 16px–24px), soft shadows, and vibrant gradients (Teal-to-Purple).

## 2. Global Styles
*   **Primary Palette:** 
    *   Deep Purple (Text & Branding)
    *   Vibrant Teal/Cyan (Primary Buttons & Progress Bars)
    *   Soft Gradients: Used in background elements and test cards.
*   **Typography:** Clean Sans-serif (e.g., Inter or Roboto). 
    *   Desktop H1: Bold, approx. 48px. 
    *   Mobile H1: Bold, approx. 32px.
*   **Buttons:** 
    *   Primary: Gradient fill with rounded corners and a "lightning" icon for CTAs.
    *   Secondary: Ghost buttons with teal/purple borders.

## 3. Component Guidelines

### A. Navbar & MegaMenu
*   **Mobile:** Sticky top header with Logo (Left) and Language Switcher (Right). Use a "Bottom Navigation Bar" for main app-like navigation (Home, All Tests, Articles, About).
*   **Desktop:** 
    *   **MegaMenu:** When hovering over "All Tests," display a multi-column dropdown showing "Explore by Category" (Personality, Relationships, Mind & Dark, etc.) with icons.
    *   **CTA:** Include the "Take a Test Now" button in the far right of the desktop navbar.

### B. Hero Area
*   **Background:** Use the provided high-quality background graphic (Profile silhouette with glowing brain).
*   **Layout:**
    *   **Mobile:** Stacked. Graphic on top, followed by the headline "Discover yourself in 5 minutes" and the primary CTA.
    *   **Desktop:** Side-by-side. Text and bullet points on the left; the provided background graphic on the right.
*   **Content:** Include social proof (e.g., "Join 500K+ people") and trust badges (100% Free, Scientific, Instant Results).

### C. Test Interface (The Engine)
*   **Question Card:** White rounded card with high elevation. One question at a time.
*   **Likert Scale:** Use vertical color-coded bars for mobile (easier for thumb tapping) and horizontal or wider vertical bars for desktop.
*   **Progress:** A sticky progress bar at the top with "Your progress is saved" feedback.

## 4. Missing Sections (To be added)
The following sections must be implemented using the existing design system:

*   **ALL Test List Page:**
    *   A searchable grid of all available tests.
    *   Filter sidebar (Desktop) or Filter Modal (Mobile) to sort by category (e.g., Career, Wellness).
*   **FAQs:**
    *   Located at the bottom of the Home and Test landing pages.
    *   Use a "Clean Accordion" style with teal accents.
*   **Testimonials:**
    *   Section title: "What our community says."
    *   Horizontal carousel of cards featuring user quotes, simplified scores, and avatars.
*   **Why PsychTest Hub:**
    *   A 3-column (Desktop) / 1-column (Mobile) layout highlighting: Scientific Validity, Privacy (GDPR), and Accessibility.
*   **About Us:**
    *   Clean text-heavy section with the brain-graphic watermark in the background. Focus on the mission to provide accessible psychology tools.
*   **Footer:**
    *   **Structure:** Logo and mission statement, Column 1 (Tests), Column 2 (Company/About), Column 3 (Legal/Privacy).
    *   **Medical Disclaimer:** Must be prominently placed at the bottom: "Educational purposes only. Not a medical diagnosis".

## 5. Responsive Behavior
*   **Popular Tests/Categories:** Use a 2-column grid on mobile and a 4-to-8 column grid on desktop.
*   **How it Works:** Use a vertical step-by-step list (1, 2, 3) for mobile and a horizontal flow with connecting arrows for desktop.
*   **Invisible Parts:** Ensure the "Language Switcher" handles EN, ES, and IT seamlessly without breaking the navbar layout.

***

**Technical Note for Agents:** Ensure all images use `alt` tags for SEO and all buttons have a `:hover` state that deepens the gradient for desktop users. Use Tailwind CSS for rapid implementation of these responsive utility classes.