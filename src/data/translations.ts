export const translations = {
  en: {
    nav: {
      home: "Home",
      allTests: "All Tests",
      articles: "Articles",
      about: "About",
      takeTestNow: "Take a Test Now",
      exploreByCategory: "Explore by Category",
      categories: {
        personality: "Personality",
        relationships: "Relationships",
        mindDark: "Mind & Dark Triad",
        careerWellness: "Career & Wellness",
      }
    },
    hero: {
      badge: "Join 500K+ people",
      title: "Discover yourself in 5 minutes",
      subtitle: "Understand your strengths, relationship patterns, and unique psychology with research-backed tests. Free, instant, and completely private.",
      cta: "Take a Test Now",
      features: {
        free: "100% Free",
        scientific: "Scientific & Validated",
        instant: "Instant Results",
      }
    },
    trust: {
      title: "Trusted by researchers and users worldwide",
      subtitle: "Our assessments are built on rigorous clinical models and public-domain psychological science.",
    },
    featuredTests: {
      title: "Featured Psychology Tests",
      subtitle: "Choose from our most popular assessments to start your journey of self-discovery.",
      takeTest: "Start Free Test",
      questions: "Questions",
      minutes: "min",
    },
    categoriesSec: {
      title: "Explore by Category",
      subtitle: "Focus on the areas of your life that matter most.",
      items: {
        personality: {
          title: "Personality & Traits",
          desc: "Understand your core behavioral styles and characteristics."
        },
        relationships: {
          title: "Relationships & Love",
          desc: "Identify your attachment styles and communication patterns."
        },
        mindDark: {
          title: "Mind & Dark Triad",
          desc: "Explore deeper mental patterns, tendencies, and complex traits."
        },
        careerWellness: {
          title: "Career & Wellness",
          desc: "Find alignment in your professional life and mental wellbeing."
        }
      }
    },
    howItWorks: {
      title: "How It Works",
      subtitle: "Three simple steps to unlock deep self-insights.",
      steps: [
        {
          num: "1",
          title: "Select an Assessment",
          desc: "Choose a scientifically validated test in personality, relationships, or mental health."
        },
        {
          num: "2",
          title: "Answer Honestly",
          desc: "Take 5–10 minutes to select responses that truly represent your daily behavior."
        },
        {
          num: "3",
          title: "Get Instant Results",
          desc: "Receive a detailed analytical dashboard with actionable tips, radar charts, and personalized insights."
        }
      ]
    },
    whyUs: {
      title: "Why PsychTestHub?",
      subtitle: "A premium, scientific-grade testing experience that respects your boundary.",
      points: [
        {
          title: "Scientific Validity",
          desc: "All of our tests are developed using established, peer-reviewed psychological models (like Goldberg's IPIP-50 for Big Five and ECR-R for attachments)."
        },
        {
          title: "Absolute Privacy (GDPR-ready)",
          desc: "No signup, no emails, no personal data tracking. Your results are computed locally and stored only in your browser's localStorage."
        },
        {
          title: "100% Accessible & Free",
          desc: "Get premium-level reports with traits, charts, and advice at zero cost. Fully optimized for high-speed use on any mobile device."
        }
      ]
    },
    testimonials: {
      title: "What our community says",
      subtitle: "Over half a million people have used our tools to understand themselves better.",
      list: [
        {
          quote: "The Big Five report was shockingly accurate! It helped me understand why I feel drained in certain workspaces and thrive in others.",
          author: "Sarah M.",
          location: "United States",
          testTaken: "Big Five Personality",
          rating: 5
        },
        {
          quote: "Finding out my attachment style was a breakthrough for my relationship. It made so many of my emotional triggers make sense.",
          author: "Mateo R.",
          location: "Spain",
          testTaken: "Attachment Style (ECR-R)",
          rating: 5
        },
        {
          quote: "A clean, ad-free experience. I loved that I didn't have to enter my email to see my results. Highly recommended!",
          author: "Giulia B.",
          location: "Italy",
          testTaken: "Dark Triad Assessment",
          rating: 5
        }
      ]
    },
    articlesSec: {
      title: "Latest Articles & Resources",
      subtitle: "Deepen your understanding of psychological concepts with our clinical guides.",
      readMore: "Read Article",
    },
    faqSec: {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about our science, security, and usage.",
      questions: [
        {
          q: "Are these tests scientifically validated?",
          a: "Yes. All tests on PsychTestHub are based on established clinical scales and public-domain psychological research. For example, our Big Five test is based on Goldberg's International Personality Item Pool (IPIP-50), which is widely used in scientific studies worldwide."
        },
        {
          q: "Do I need to sign up or pay to see my results?",
          a: "No. PsychTestHub is 100% free and requires no signup or registration. We believe self-discovery tools should be universally accessible without paywalls or forced email collection."
        },
        {
          q: "Is my personal data safe and private?",
          a: "Absolutely. We do not store your answers or results on any database. Your responses are processed locally in your browser, and the results are stored strictly in your browser's localStorage. We are fully GDPR and COPPA compliant."
        },
        {
          q: "Can I use these tests for a medical diagnosis?",
          a: "No. All assessments on PsychTestHub are intended for educational and self-reflection purposes only. They are not medical screeners and do not constitute professional diagnosis or therapeutic advice."
        }
      ]
    },
    newsletterSec: {
      title: "Get Weekly Insights",
      subtitle: "Subscribe to receive psychological self-development tips and updates on new assessments.",
      placeholder: "Enter your email address",
      btn: "Subscribe",
      privacy: "We respect your privacy. Unsubscribe at any time."
    },
    footerSec: {
      mission: "Making scientific psychology accessible to everyone. Discover your personality, understand your relationship patterns, and unlock personal growth.",
      columns: {
        tests: {
          title: "Psychology Tests",
          links: [
            { text: "Big Five Personality", href: "#" },
            { text: "Attachment Style (ECR-R)", href: "#" },
            { text: "Dark Triad Test", href: "#" },
            { text: "Anxiety Screener (GAD-7)", href: "#" }
          ]
        },
        company: {
          title: "Platform",
          links: [
            { text: "About Us", href: "#" },
            { text: "Science & Validity", href: "#" },
            { text: "Latest Articles", href: "#" }
          ]
        },
        legal: {
          title: "Legal & Privacy",
          links: [
            { text: "Privacy Policy", href: "#" },
            { text: "Terms of Service", href: "#" },
            { text: "Cookie Settings", href: "#" }
          ]
        }
      },
      disclaimer: "Educational purposes only. Not a medical diagnosis. If you are experiencing distress, please seek professional clinical support.",
      rights: "© 2026 PsychTestHub. All rights reserved."
    }
  }
};

export type Translations = typeof translations.en;
export type Locale = "en";
export const defaultLocale = "en" as Locale;
