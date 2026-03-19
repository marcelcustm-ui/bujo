import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info" | "spicy";
  spicyLevel?: number;
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  spicyLevel,
  size = "sm",
  className = "",
}: BadgeProps) {
  const variants: Record<string, string> = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-700",
    spicy: "",
  };

  const spicyColors: Record<number, string> = {
    0: "bg-slate-100 text-slate-500",
    1: "bg-yellow-100 text-yellow-700",
    2: "bg-orange-100 text-orange-600",
    3: "bg-orange-200 text-orange-700",
    4: "bg-red-100 text-red-600",
    5: "bg-red-200 text-red-700",
  };

  const sizes: Record<string, string> = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  const colorClass = variant === "spicy" && spicyLevel !== undefined
    ? spicyColors[spicyLevel] || spicyColors[0]
    : variants[variant];

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-semibold ${colorClass} ${sizes[size]} ${className}`}>
      {variant === "spicy" && spicyLevel !== undefined && spicyLevel > 0 && (
        <span>{"🌶️".repeat(Math.min(spicyLevel, 5))}</span>
      )}
      {children}
    </span>
  );
}

export function SpicyBadge({ level }: { level: number }) {
  if (level === 0) return null;

  const labels: Record<number, string> = {
    1: "Mild",
    2: "Sedang",
    3: "Pedas",
    4: "Ekstra Pedas",
    5: "Gila Pedas!",
  };

  return (
    <Badge variant="spicy" spicyLevel={level}>
      {labels[level] || ""}
    </Badge>
  );
}
