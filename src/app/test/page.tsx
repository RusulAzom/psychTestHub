import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import TestSearch from "@/components/test/TestSearch";
import { psychologyTests } from "@/data/tests";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://psych-test-hub.vercel.app"),
  title: "All Psychology Tests | Free, Scientific & No Signup | PsychTestHub",
  description: "Browse all free psychology tests on PsychTestHub. Take scientifically validated personality, relationship, and mental health assessments with instant results. Available in USA, Canada, Italy, Spain.",
  keywords: [
    "psychology tests",
    "personality test",
    "big five test",
    "attachment style test",
    "dark triad test",
    "free personality test",
    "mental health test",
    "no signup test",
    "online psychology assessment",
    "self-discovery quiz",
    "OCEAN personality",
    "love language test",
    "anxiety test",
    "stress test",
    "IQ test",
    "self-esteem test",
    "ADHD test",
    "depression test",
    "psychology quiz USA",
    "psychology test Canada",
    "test psicologici Italia",
    "test psicológicos España",
  ],
  authors: [{ name: "PsychTestHub Team" }],
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "All Psychology Tests | Free, Scientific & No Signup | PsychTestHub",
    description: "Take free, scientifically validated psychology tests. Discover your personality, attachment style, and more. Instant results, no signup required. Available worldwide.",
    url: "https://psych-test-hub.vercel.app/test",
    siteName: "PsychTestHub",
    images: [
      {
        url: "/hero-cover.png",
        width: 1200,
        height: 630,
        alt: "PsychTestHub - All Psychology Tests",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All Psychology Tests | Free & Scientific | PsychTestHub",
    description: "Browse all free psychology tests. Take scientifically validated assessments with instant results. No signup required.",
    images: ["/hero-cover.png"],
  },
  alternates: {
    canonical: "/test",
    languages: {
      en: "/test",
      es: "/test",
      it: "/test",
    },
  },
};

export default function TestsPage() {
  const categories = [
    { id: "all", label: "All Tests", icon: "🔬", description: "Browse all assessments" },
    { id: "personality", label: "Personality & Intelligence", icon: "🧠", description: "Discover your core traits" },
    { id: "relationships", label: "Relationships & Love", icon: "❤️", description: "Understand connection patterns" },
    { id: "mindDark", label: "Mind & Dark Triad", icon: "🧘", description: "Explore deeper mental patterns" },
    { id: "careerWellness", label: "Career & Wellness", icon: "🌱", description: "Find alignment and wellbeing" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#070B16]">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Header */}
        <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
          {/* Background effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-brand-purple/20 to-transparent blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-gradient-to-tl from-brand-cyan/15 to-transparent blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full mb-6 animate-fade-in">
                <span className="text-brand-cyan text-sm">🧪</span>
                <span className="text-xs sm:text-sm font-bold text-white">15+ Scientific Assessments</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
                All Psychology Tests
              </h1>

              <p className="text-lg sm:text-xl text-[#CBD5E1] mb-8 max-w-2xl mx-auto leading-relaxed">
                Free, validated assessments for personality, relationships, and mental wellbeing.
                No signup. Instant results.
              </p>

              {/* Trust badges */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <span className="badge badge-cyan text-[10px]">100% Free</span>
                <span className="badge badge-purple text-[10px]">Scientific</span>
                <span className="badge badge-green text-[10px]">No Signup</span>
                <span className="badge badge-blue text-[10px]">Instant Results</span>
              </div>

              {/* Search */}
              <div className="max-w-xl mx-auto">
                <TestSearch tests={psychologyTests} />
              </div>
            </div>
          </div>
        </section>

        {/* Categories + Tests Grid */}
        <section className="py-12 sm:py-16 bg-[#0B1220]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section header */}
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
                Explore by Category
              </h2>
              <p className="text-base sm:text-lg text-[#94A3B8] font-medium max-w-2xl mx-auto">
                Choose an area of your life to explore. Each test is designed by clinical psychologists and takes only a few minutes.
              </p>
            </div>

            {/* Category cards + test lists */}
            <div className="space-y-6">
              {categories
                .filter((cat) => cat.id !== "all")
                .map((category) => {
                  const categoryTests = psychologyTests.filter(
                    (test) => test.category === category.id
                  );

                  return (
                    <div key={category.id} className="card-dark p-5 sm:p-6">
                      {/* Category header */}
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-2xl">
                          {category.icon}
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-extrabold text-white">
                            {category.label}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#94A3B8] font-medium">
                            {category.description}
                          </p>
                        </div>
                      </div>

                      {/* Tests grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {categoryTests.map((test) => (
                          <a
                            key={test.id}
                            href={test.id === "big-five" ? "/test/big-five" : test.id === "adhd" ? "/test/adhd" : test.id === "attachment-style" ? "/test/attachment-style" : test.id === "anxiety-gad7" ? "/test/anxiety-gad7" : test.id === "love-language" ? "/test/love-language" : test.id === "dark-triad" ? "/test/dark-triad" : test.id === "depression" ? "/test/depression" : test.id === "stress" ? "/test/stress" : test.id === "iq" ? "/test/iq" : test.id === "career" ? "/test/career" : test.id === "self-esteem" ? "/test/self-esteem" : test.id === "emotional-intelligence" ? "/test/emotional-intelligence" : test.id === "communication" ? "/test/communication" : test.id === "resilience" ? "/test/resilience" : test.id === "creativity" ? "/test/creativity" : `#${test.slug}`}
                            className="group block p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-purple/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
                          >
                            <div className="flex items-start gap-3 mb-3">
                              <div className="text-3xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                                {test.icon}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm sm:text-base font-extrabold text-white leading-tight mb-1 group-hover:text-brand-cyan transition-colors">
                                  {test.title}
                                </h4>
                                <p className="text-xs text-[#94A3B8] font-medium">
                                  {test.subtitle}
                                </p>
                              </div>
                            </div>

                            <p className="text-xs text-[#CBD5E1] leading-relaxed mb-4 line-clamp-2">
                              {test.description}
                            </p>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold text-[#94A3B8]">
                                <span className="flex items-center gap-1">
                                  <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                  </svg>
                                  {test.questionCount}
                                </span>
                                <span className="flex items-center gap-1">
                                  <svg className="w-3.5 h-3.5 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  {test.durationMinutes} min
                                </span>
                              </div>

                              <div className="flex items-center gap-1 text-brand-cyan text-xs font-bold">
                                <span>Start</span>
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                              </div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Trust / Why Section */}
        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-6 sm:p-8 text-center">
                <div className="text-4xl mb-4">🔬</div>
                <h3 className="text-white font-extrabold text-base mb-2">Scientific Validity</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  Built on established models like Goldberg&apos;s IPIP-50, ECR-R, and SD3. Trusted by researchers worldwide.
                </p>
              </div>
              <div className="glass-card p-6 sm:p-8 text-center">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="text-white font-extrabold text-base mb-2">Complete Privacy</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  No signup, no email, no tracking. Your results stay in your browser and are never sent to a server.
                </p>
              </div>
              <div className="glass-card p-6 sm:p-8 text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-white font-extrabold text-base mb-2">Instant Results</h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  Get detailed scores, radar charts, and personalized insights immediately after completing each test.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
      <ScrollToTopButton />
    </div>
  );
}
