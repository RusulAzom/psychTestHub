import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  icon?: "lightning" | "arrow-right" | "chevron-right" | "none";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  icon = "none",
  className = "",
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-cyan active:scale-[0.97] disabled:opacity-65 disabled:pointer-events-none";
  
  const sizeStyles = {
    sm: "px-5 py-2.5 text-sm gap-1.5",
    md: "px-7 py-3 text-base gap-2 shadow-sm",
    lg: "px-9 py-4 text-lg gap-2 shadow-md",
  };

  const variantStyles = {
    primary: "text-white gradient-primary hover:shadow-lg hover:shadow-brand-purple/25 border-0 relative overflow-hidden after:absolute after:inset-0 after:bg-white/10 after:opacity-0 hover:after:opacity-100 hover:scale-[1.02]",
    secondary: "bg-white/5 text-white border border-white/10 hover:border-brand-purple/30 hover:bg-white/10 hover:shadow-md backdrop-blur-sm",
    ghost: "bg-transparent text-white hover:text-brand-purple hover:bg-white/5 border border-transparent hover:border-brand-purple/20",
    link: "bg-transparent text-brand-cyan hover:text-brand-cyan-dark underline underline-offset-2 p-0 focus:ring-0 focus:ring-offset-0",
  };

  const renderIcon = () => {
    if (icon === "lightning") {
      return (
        <svg className="w-5 h-5 animate-pulse-soft" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
      );
    }
    if (icon === "arrow-right") {
      return (
        <svg className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      );
    }
    if (icon === "chevron-right") {
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      );
    }
    return null;
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} group ${className}`}
      {...props}
    >
      {children}
      {renderIcon()}
    </button>
  );
};
export default Button;