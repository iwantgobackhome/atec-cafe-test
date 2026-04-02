"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/menu", label: "메뉴", icon: "restaurant_menu" },
  { href: "/orders", label: "주문내역", icon: "receipt_long" },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/85 glass-nav border-t border-outline-variant/10 z-50 flex items-center justify-around">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center gap-0.5 text-xs font-medium transition-colors ${
              active ? "text-[#D70051]" : "text-zinc-400"
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">
              {tab.icon}
            </span>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
