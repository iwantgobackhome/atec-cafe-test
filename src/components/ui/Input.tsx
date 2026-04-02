"use client";

import { type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({ label, className = "", ...props }: InputProps) {
  return (
    <div className="group flex items-stretch gap-0">
      <div className="w-1 rounded-full bg-transparent group-focus-within:bg-primary transition-colors shrink-0" />
      <div className="flex-1 flex flex-col gap-1.5 pl-4">
        {label && (
          <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase font-label">
            {label}
          </label>
        )}
        <input
          className={`w-full bg-surface-container border-0 rounded-lg px-4 py-3 text-on-surface placeholder:text-outline/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body text-sm ${className}`}
          {...props}
        />
      </div>
    </div>
  );
}
