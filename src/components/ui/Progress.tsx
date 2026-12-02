"use client";

import React from "react";

/**
 * Progress Bar component - used to show test progress
 * Follows PsychTestHub design system: deep purple primary, teal/cyan highlights
 */
export interface ProgressBarProps {
  /** Current progress percentage (0-100) */
  progress: number;
  /** Total questions or steps */
  total?: number;
  /** Optional label text */
  label?: string;
  /** Optional show percentage display */
  showPercentage?: boolean;
  /** Custom className */
  className?: string;
  /** Animation duration in ms */
  duration?: number;
}

/**
 * Horizontal progress bar for test questionnaires
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  total,
  label,
  showPercentage = true,
  className = "",
  duration = 500,
}) => {
  const percentage = total ? Math.round((progress / total) * 100) : progress;

  return (
    <div className={`mb-4 ${className}`}>
      {/* Label */}
      {label && (
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-xs font-bold text-brand-cyan tracking-wide">{label}</span>
          <span className="text-xs text-[#94A3B8]">{percentage}%</span>
        </div>
      )}

      {/* Progress Bar */}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
        <div
          className={`h-full gradient-teal-cyan rounded-full transition-all duration-${duration} ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Percentage display */}
      {showPercentage && (
        <div className="flex items-center justify-center text-xs font-bold text-white">
          {percentage}%
        </div>
      )}
    </div>
  );
};

export default ProgressBar;