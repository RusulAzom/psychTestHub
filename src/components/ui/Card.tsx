import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  shadow?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
  borderBrand?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = "md",
  shadow = "md",
  hoverable = false,
  borderBrand = false,
  className = "",
  ...props
}) => {
  const paddings = {
    none: "p-0",
    sm: "p-4 sm:p-5",
    md: "p-6 sm:p-8",
    lg: "p-8 sm:p-10",
  };

  const shadows = {
    none: "shadow-none",
    sm: "shadow-[0_2px_8px_rgba(0,0,0,0.04)]",
    md: "shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
    lg: "shadow-[0_20px_50px_rgba(45,12,87,0.05)]",
  };

  const hoverClass = hoverable
    ? "transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(45,12,87,0.08)] border-transparent hover:border-brand-purple/10"
    : "";

  const borderClass = borderBrand 
    ? "border-l-4 border-brand-teal" 
    : "border border-gray-100/80";

  return (
    <div
      className={`bg-white rounded-3xl ${paddings[padding]} ${shadows[shadow]} ${borderClass} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
export default Card;
