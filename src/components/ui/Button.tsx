"use client";

import { type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

const variantStyles: Record<Variant, string> = {
  primary:
    "primary-gradient text-on-primary font-headline font-bold shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98]",
  secondary:
    "bg-surface-container-high text-on-surface-variant font-bold hover:bg-surface-container-highest",
  danger:
    "bg-error-container text-on-error-container font-bold hover:opacity-90",
  ghost: "text-primary hover:underline bg-transparent",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: string;
}

export default function Button({
  variant = "primary",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && (
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
      )}
      {children}
    </button>
  );
}
