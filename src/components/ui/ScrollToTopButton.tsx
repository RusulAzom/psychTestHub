"use client";

import React, { useState, useEffect } from "react";
import { Button } from "./Button";

interface ScrollToTopButtonProps {
  /** Optional custom className */
  className?: string;
  /** Optional icon name (lightning, arrow-up, none) */
  icon?: "arrow-up" | "none";
  /** Optional visibility mode: "auto" or "always" */
  visibility?: "auto" | "always";
}

/**
 * Scroll to Top button - appears at bottom-right corner
 * Provides smooth scrolling to top of page
 */
export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({
  className = "",
  icon = "arrow-up",
  visibility = "auto",
}) => {
  const [showButton, setShowButton] = useState(false);

  // Show/hide button based on scroll position (auto mode)
  useEffect(() => {
    if (visibility === "always") {
      setShowButton(true);
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY || document.documentElement.scrollTop;
      setShowButton(scrollPosition > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [visibility]);

  return (
    <button
      className={`
        fixed bottom-6 right-6 z-50 
        ${showButton ? "visible" : "hidden"}
        ${!showButton ? "opacity-0" : ""}
        transition-all duration-300 
        rounded-full bg-brand-purple hover:bg-brand-purple/90 
        text-white hover:text-white 
        w-12 h-12 flex items-center justify-center 
        shadow-lg shadow-brand-purple/20 
        transition-colors duration-200 
        ${className}
      `}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
    >
      {icon !== "none" ? (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      ) : null}
    </button>
  );
};

export default ScrollToTopButton;