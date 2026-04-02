"use client";

import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  icon?: string;
  duration?: number;
  onClose: () => void;
}

export default function Toast({
  message,
  icon = "check_circle",
  duration = 5000,
  onClose,
}: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-3 bg-surface-container-lowest editorial-shadow rounded-full px-6 py-3 border-l-4 border-primary transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
      }`}
      onClick={onClose}
    >
      <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
        {icon}
      </span>
      <span className="text-sm font-medium text-on-surface">{message}</span>
    </div>
  );
}
