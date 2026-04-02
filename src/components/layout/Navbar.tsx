"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/hooks/useNotifications";
import { logout } from "@/lib/firebase/auth";

export default function Navbar() {
  const pathname = usePathname();
  const { userProfile, firebaseUser } = useAuth();
  const { unreadCount } = useNotifications(firebaseUser?.uid);

  const links = [
    { href: "/menu", label: "메뉴" },
    { href: "/orders", label: "주문 내역" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/85 glass-nav shadow-sm shadow-zinc-200/50">
      <div className="flex justify-between items-center h-16 px-6 w-full max-w-full">
        <div className="flex items-center gap-8">
          <Link
            href="/menu"
            className="text-2xl font-black italic tracking-tighter text-[#D70051] font-headline"
          >
            ATEC Cafe
          </Link>
          <nav className="hidden md:flex items-center gap-6 font-headline font-medium text-sm tracking-tight">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href
                    ? "text-[#D70051] font-bold border-b-2 border-[#D70051] pb-1"
                    : "text-zinc-500 hover:text-[#D70051] transition-colors"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-zinc-50 transition-colors active:scale-95 relative">
            <span className="material-symbols-outlined text-zinc-600">
              notifications
            </span>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-error text-on-error text-[10px] font-bold px-1">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/30">
            {userProfile && (
              <span className="text-sm text-on-surface-variant hidden sm:block">
                {userProfile.displayName}
              </span>
            )}
            <button
              onClick={() => logout()}
              className="p-2 rounded-full hover:bg-zinc-50 transition-colors active:scale-95"
              title="로그아웃"
            >
              <span className="material-symbols-outlined text-zinc-600">
                logout
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
