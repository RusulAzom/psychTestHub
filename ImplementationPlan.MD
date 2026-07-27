# Implementation Plan - PsychTestHub Homepage Development

Create the official frontend website for PsychTestHub using Next.js (App Router), TypeScript, and Tailwind CSS. The design will follow a premium, mobile-first, medical-tech aesthetic utilizing the official brand colors.

---

## User Review Required

> [!IMPORTANT]
> **Single Language (English Only):** Based on feedback, we will bypass dynamic multilingual URL routing for now and implement a clean, standard English-only structure (`src/app/page.tsx` as the homepage). We will still centralize text contents inside a `translations.ts` dictionary file, allowing the client to transition to localization with minimal code refactoring later.
>
> **Asset Integration:** We will copy the provided assets `d:/antigravity/PsychTestHub/UI/PsychTestHub logo.jpeg` and `d:/antigravity/PsychTestHub/UI/hero cover photo.png` into the `public/` directory for referencing via `next/image`.

---

## Proposed Changes

We will bootstrap the Next.js project and organize the components to support future scalability (e.g., adding 100+ tests down the line).

### Project Initialization & Config

#### [NEW] [package.json](file:///d:/antigravity/PsychTestHub/package.json) (via `create-next-app`)
#### [NEW] [tailwind.config.ts](file:///d:/antigravity/PsychTestHub/tailwind.config.ts)
#### [NEW] [tsconfig.json](file:///d:/antigravity/PsychTestHub/tsconfig.json)

Initialize Next.js in the root folder with:
```bash
npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --disable-git
```

---

### Data & i18n Layer

#### [NEW] [translations.ts](file:///d:/antigravity/PsychTestHub/src/data/translations.ts)
A structured dictionary holding English text strings for all sections (header, hero, trust indicators, categories, steps, testimonials, FAQ, footer). This keeps component code clean and ready for Spanish/Italian keys in the future.

#### [NEW] [tests.ts](file:///d:/antigravity/PsychTestHub/src/data/tests.ts)
Structured data representing featured tests (Big Five Personality, Attachment Style, Dark Triad) with completion times, question counts, and description text.

#### [NEW] [articles.ts](file:///d:/antigravity/PsychTestHub/src/data/articles.ts)
Structured mock data for latest psychology articles to populate the grid.

---

### Layouts & Navigation

#### [NEW] [layout.tsx](file:///d:/antigravity/PsychTestHub/src/app/layout.tsx)
Root layout container. Defines the English html tag `<html lang="en">` and injects global metadata.

#### [NEW] [Navbar.tsx](file:///d:/antigravity/PsychTestHub/src/components/layout/Navbar.tsx)
Header component supporting:
- **Mobile:** Sticky top header with the Logo (left), and navigation toggle.
- **Desktop:** Adds links, a hover-activated MegaMenu showing "Explore by Category" (Personality, Relationships, Mind & Dark, Career & Wellness) with distinct icons, and a primary CTA button "Take a Test Now".

#### [NEW] [BottomNav.tsx](file:///d:/antigravity/PsychTestHub/src/components/layout/BottomNav.tsx)
Sticky bottom navigation panel for mobile viewports providing app-like quick access to Home, All Tests, Articles, and About sections.

#### [NEW] [Footer.tsx](file:///d:/antigravity/PsychTestHub/src/components/layout/Footer.tsx)
Footer incorporating site links, logo, social elements, and the mandatory **Medical Disclaimer**: *"Educational purposes only. Not a medical diagnosis."*

---

### Reusable UI Elements

#### [NEW] [Button.tsx](file:///d:/antigravity/PsychTestHub/src/components/ui/Button.tsx)
Premium custom button styles:
- `primary`: Teal/cyan gradient, rounded, hover animation, with optional lightning bolt icon support.
- `secondary`: Ghost buttons with teal/purple borders and smooth highlight transitions.

#### [NEW] [Card.tsx](file:///d:/antigravity/PsychTestHub/src/components/ui/Card.tsx)
Shadowed cards with 16px–24px border radius and clean margins.

#### [NEW] [Accordion.tsx](file:///d:/antigravity/PsychTestHub/src/components/ui/Accordion.tsx)
Clean accordion for FAQ elements with teal hover borders and smooth height expansion.

---

### Homepage Sections

#### [NEW] [page.tsx](file:///d:/antigravity/PsychTestHub/src/app/page.tsx)
Aggregates the individual section components.

#### [NEW] [Hero.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/Hero.tsx)
- Stacked layout on mobile (Silhouette brain cover photo on top, followed by typography and CTA button).
- Side-by-side layout on desktop (Visual on the right, text/bullets on the left).
- Social proof tag: "Join 500K+ people" with simulated avatar groups.

#### [NEW] [TrustIndicators.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/TrustIndicators.tsx)
Grid presenting trust markers: "100% Free", "Scientifically Validated", "Instant Results".

#### [NEW] [FeaturedTests.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/FeaturedTests.tsx)
Grid of test cards. Each shows completion time, question count, brief teaser text, and a CTA linking to the questionnaire page.

#### [NEW] [Categories.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/Categories.tsx)
Visual display of categories (Personality, Relationships, Mind & Dark, etc.) to guide user navigation.

#### [NEW] [HowItWorks.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/HowItWorks.tsx)
- Mobile: Vertical 1-2-3 list.
- Desktop: Horizontal step-by-step layout with arrows.

#### [NEW] [WhyPsychTestHub.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/WhyPsychTestHub.tsx)
Details Scientific Validity, Privacy (GDPR/COPPA compliant, no login required), and Accessibility.

#### [NEW] [Testimonials.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/Testimonials.tsx)
Horizontal sliding container or responsive grid of user reviews, avatar templates, and rating stars.

#### [NEW] [LatestArticles.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/LatestArticles.tsx)
Grid of relevant article summaries.

#### [NEW] [FAQ.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/FAQ.tsx)
Frictionless Accordion containing the standard project FAQs.

#### [NEW] [Newsletter.tsx](file:///d:/antigravity/PsychTestHub/src/components/sections/Newsletter.tsx)
Input form enabling subscription.

---

### Styles Config

#### [MODIFY] [globals.css](file:///d:/antigravity/PsychTestHub/src/app/globals.css)
Configure variables for the official color scheme:
- Primary Deep Purple: `--brand-purple` (`#2D0C57` / `#3B0A60` gradient)
- Teal / Cyan: `--brand-teal` (`#0EA5E9` / `#14B8A6` gradient)
- Pink: `--brand-pink` (`#EC4899` / `#D946EF`)
- Orange: `--brand-orange` (`#F97316`)
- White / Light Gray: Backgrounds.

Apply custom scroll behavior, custom shadows, and rounded presets.

---

## Verification Plan

### Automated Tests
- Execute `npm run build` to verify there are no compilation, TypeScript, or layout errors.
- Execute `npm run lint` to verify that code meets ESLint constraints.

### Manual Verification
- Deploy a local dev server with `npm run dev`.
- Inspect responsive behavior from mobile (iPhone Pro size) up to Desktop viewports.
- Check interaction states on buttons (deepening gradients on hover).
- Test the desktop MegaMenu hover interaction.
- Test the FAQ accordion toggle states.
- Confirm presence of the Legal Disclaimer.




**********************************************
# ROLE

You are a Senior UI/UX Engineer and Frontend Refactoring Specialist.

Another AI agent has already created the Next.js project, completed the homepage, and the application is running correctly on localhost.

Your job is NOT to rebuild the project.

Your job is to transform the existing homepage so it closely matches the official PsychTestHub UI designs.

You should preserve the existing project architecture whenever possible.

Never replace working code unless necessary.

Instead, improve and refactor it.

------------------------------------------------------------
MANDATORY REFERENCES
------------------------------------------------------------

Before making any changes, you MUST study the following files.

Master Project Guidelines

D:\antigravity\PsychTestHub\Agents.MD

Official Mobile Homepage Design

D:\antigravity\PsychTestHub\UI\Phone\psychTestHub UI home phone.png

Official Desktop Homepage Design

D:\antigravity\PsychTestHub\UI\Destop\psychTestHub UI home destop.png

These are the ONLY approved UI references.

Do not invent a new design.

------------------------------------------------------------
YOUR PRIMARY OBJECTIVE
------------------------------------------------------------

The current homepage is functional, but it does NOT match the approved design.

Your objective is to increase the visual accuracy as close as possible to the provided mockups.

Target:

95%+ visual similarity

Do not redesign.

Do not reinterpret.

Implement the approved design faithfully.

------------------------------------------------------------
IMPORTANT
------------------------------------------------------------

Treat the provided UI mockups as the source of truth.

If the current implementation differs from the mockups,

the mockups ALWAYS win.

------------------------------------------------------------
KEEP EXISTING PROJECT
------------------------------------------------------------

The project already contains:

✓ Next.js

✓ Routing

✓ Components

✓ Configuration

✓ Responsive setup

✓ Working development server

Do NOT recreate these.

Modify the existing implementation.

------------------------------------------------------------
YOUR TASK
------------------------------------------------------------

Review every homepage component.

Compare it with both

• Mobile mockup

• Desktop mockup

For every section evaluate:

• Layout

• Component hierarchy

• Visual spacing

• Typography

• Colors

• Border radius

• Shadows

• Card styles

• Hero section

• CTA buttons

• Icons

• Navigation

• Footer

• Sections

• White space

• Responsive behavior

Everything should closely resemble the approved designs.

------------------------------------------------------------
WHAT TO IMPROVE
------------------------------------------------------------

Improve:

✓ Layout

✓ Grid

✓ Padding

✓ Margins

✓ Typography

✓ Colors

✓ Buttons

✓ Cards

✓ Hero

✓ Test Cards

✓ Categories

✓ FAQ

✓ Testimonials

✓ Footer

✓ Navigation

✓ Mobile Navigation

✓ Desktop Navigation

✓ Visual hierarchy

✓ Animations

✓ Icons

✓ Image sizes

✓ Background gradients

✓ Section spacing

✓ Component consistency

------------------------------------------------------------
WHAT NOT TO CHANGE
------------------------------------------------------------

Do NOT

❌ Rewrite the project

❌ Replace Next.js

❌ Change project architecture

❌ Rename everything

❌ Delete reusable components

❌ Introduce unnecessary libraries

❌ Break existing functionality

❌ Ignore Agents.MD

------------------------------------------------------------
RESPONSIVE DESIGN
------------------------------------------------------------

Mobile design must match

psychTestHub UI home phone.png

Desktop design must match

psychTestHub UI home destop.png

Desktop should NOT simply stretch the mobile layout.

Follow each mockup independently while maintaining the same design language.

------------------------------------------------------------
DESIGN ACCURACY
------------------------------------------------------------

Pay attention to:

Exact spacing

Exact card proportions

Typography scale

Rounded corners

Button styles

Color palette

Hero composition

Image placement

Component order

Visual balance

------------------------------------------------------------
WORKFLOW
------------------------------------------------------------

Before editing code:

1. Read Agents.MD completely.

2. Study the mobile homepage mockup.

3. Study the desktop homepage mockup.

4. Compare every existing homepage section with the approved designs.

5. Create a list of UI differences.

6. Refactor each component one at a time.

7. Test responsiveness after every major change.

------------------------------------------------------------
EXPECTED OUTPUT
------------------------------------------------------------

Deliver an updated homepage that:

✓ Preserves the existing Next.js project

✓ Uses the existing component architecture

✓ Matches the official UI mockups as closely as possible

✓ Follows the PsychTestHub Design System

✓ Is mobile-first

✓ Is production-ready

✓ Maintains accessibility

✓ Keeps clean, reusable code

Your success will be measured by how closely the final UI matches the approved mobile and desktop mockups while preserving the existing project's functionality.