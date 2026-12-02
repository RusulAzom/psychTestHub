"use client";

import React from "react";
import { ProgressBar } from "./Progress";

/**
 * TestProgress - specialized progress component for questionnaire flow
 * Shows question number/total and a progress bar
 */
export interface TestProgressProps {
  /** Current question index (0-based) */
  current: number;
  /** Total number of questions */
  total: number;
  /** Optional label text */
  label?: string;
  /** Show percentage instead of question number */
  showPercentage?: boolean;
  /** Show navigation context (prev/next) */
  showNavigation?: boolean;
  /** Custom className */
  className?: string;
}

/**
 * TestProgress displays question progression in the questionnaire
 */
export const TestProgress: React.FC<TestProgressProps> = ({
  current,
  total,
  label,
  showPercentage = false,
  showNavigation = false,
  className = "",
}) => {
  const questionNumber = current + 1;
  const percentage = Math.round((questionNumber / total) * 100);

  return (
    <div className={`mb-6 ${className}`}>
      {/* Progress Bar */}
      <ProgressBar
        progress={percentage}
        total={100}
        label={label}
        showPercentage
        className="mb-3"
      />

      {/* Question Number Display */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-brand-cyan tracking-wide">
          {showPercentage ? `${percentage}%` : `Question ${questionNumber}`}
        </span>

        {showNavigation && total > 1 && (
          <div className="flex gap-2">
            <button
              className="text-[10px] font-bold text-brand-purple hover:text-brand-purple/90 transition-colors"
              aria-label="Previous question"
            >
              Prev
            </button>
            <button
              className="text-[10px] font-bold text-brand-purple hover:text-brand-purple/90 transition-colors"
              aria-label="Next question"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestProgress;