import React from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustIndicators from "@/components/sections/TrustIndicators";
import FeaturedTests from "@/components/sections/FeaturedTests";
import Categories from "@/components/sections/Categories";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyPsychTestHub from "@/components/sections/WhyPsychTestHub";
import Testimonials from "@/components/sections/Testimonials";
import LatestArticles from "@/components/sections/LatestArticles";
import FAQ from "@/components/sections/FAQ";
import Newsletter from "@/components/sections/Newsletter";
import CookieConsent from "@/components/cookie/CookieConsent";
import ScrollToTopButton from "@/components/ui/ScrollToTopButton";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      {/* Top sticky Navigation Header */}
      <Navbar />

      <main className="flex-grow flex flex-col">
        {/* Hero Area */}
        <Hero />

        {/* Scientific Trust Indicator Badges */}
        <TrustIndicators />

        {/* Popular Assessments Grid */}
        <FeaturedTests />

        {/* Category Browser */}
        <Categories />

        {/* Explanatory Steps */}
        <HowItWorks />

        {/* Platform Advantages */}
        <WhyPsychTestHub />

        {/* Community Testimonials Snap Carousel */}
        <Testimonials />

        {/* Clinical Articles Feed */}
        <LatestArticles />

        {/* FAQ Accordion Accordance */}
        <FAQ />

        {/* Newsletter CTA Block */}
        <Newsletter />
      </main>

      {/* Main Footer with legal disclosure */}
      <Footer />

      {/* Bottom Sticky Tab Navigation for Mobile */}
      <BottomNav />

      <ScrollToTopButton />
      <CookieConsent />
    </>
  );
}
