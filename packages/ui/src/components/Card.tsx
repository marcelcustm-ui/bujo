import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
  padding?: "sm" | "md" | "lg" | "none";
}

export function Card({
  children,
  className = "",
  interactive = false,
  onClick,
  padding = "md",
}: CardProps) {
  const paddings: Record<string, string> = {
    none: "",
    sm: "p-3",
    md: "p-5",
    lg: "p-7",
  };

  const baseClasses = `bg-white rounded-2xl shadow-card border border-slate-100 transition-all duration-200 ${paddings[padding]}`;
  const interactiveClasses = interactive
    ? "cursor-pointer hover:shadow-card-hover hover:border-navy-200 hover:-translate-y-0.5 active:translate-y-0 active:shadow-card"
    : "hover:shadow-card-hover";

  return (
    <div className={`${baseClasses} ${interactiveClasses} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: { value: number; isPositive: boolean };
  className?: string;
}

export function StatCard({ title, value, subtitle, icon, trend, className = "" }: StatCardProps) {
  return (
    <Card className={`animate-fade-in ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-navy-900 mt-1">{value}</p>
          {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${trend.isPositive ? "text-emerald-600" : "text-red-500"}`}>
              <span>{trend.isPositive ? "↑" : "↓"}</span>
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-slate-400 font-normal">vs kemarin</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center text-xl">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
