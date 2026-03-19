import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 min-h-touch";

  const variants: Record<string, string> = {
    primary: "bg-navy-900 text-white hover:bg-navy-800 active:bg-navy-950 focus:ring-navy-500 shadow-navy hover:shadow-lg",
    accent: "bg-amber-500 text-navy-900 font-semibold hover:bg-amber-400 active:bg-amber-600 focus:ring-amber-400 shadow-md hover:shadow-glow-amber",
    outline: "border-2 border-navy-200 text-navy-900 hover:bg-navy-50 active:bg-navy-100 focus:ring-navy-300",
    ghost: "text-navy-700 hover:bg-slate-100 active:bg-slate-200 rounded-lg",
    danger: "bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus:ring-red-400",
  };

  const sizes: Record<string, string> = {
    sm: "px-3 py-2 text-sm gap-1.5",
    md: "px-5 py-3 text-body gap-2",
    lg: "px-7 py-4 text-body-lg gap-2.5",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabled || isLoading ? "opacity-60 cursor-not-allowed" : ""} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </button>
  );
}
