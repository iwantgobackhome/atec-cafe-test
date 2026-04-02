"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { logout } from "@/lib/firebase/auth";

const navItems = [
  { href: "/admin/dashboard", label: "대시보드", icon: "dashboard" },
  { href: "/admin/menu", label: "메뉴 관리", icon: "restaurant_menu" },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { userProfile } = useAuth();

  return (
    <>
      {/* Sidebar */}
      <aside className="hidden lg:flex h-screen w-64 fixed left-0 top-0 bg-zinc-50 flex-col py-8 z-40">
        <div className="px-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-on-primary font-headline font-bold text-lg">
              A
            </div>
            <div>
              <p className="font-headline font-bold text-on-surface text-sm">
                관리자 콘솔
              </p>
              <p className="text-xs text-on-surface-variant">ATEC Cafe</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#D70051]/10 text-[#D70051] font-semibold border-l-4 border-[#D70051]"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 mt-auto space-y-1">
          <div className="px-4 py-3 text-sm text-on-surface-variant">
            {userProfile?.displayName}
          </div>
          <button
            onClick={() => logout()}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-on-surface-variant hover:bg-surface-container-low w-full transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">
              logout
            </span>
            로그아웃
          </button>
        </div>
      </aside>

      {/* Top bar for admin */}
      <header className="fixed top-0 left-0 lg:left-64 right-0 z-50 bg-white/85 glass-nav shadow-sm shadow-zinc-200/50">
        <div className="flex justify-between items-center h-16 px-6">
          <div className="lg:hidden flex items-center gap-3">
            <Link
              href="/admin/dashboard"
              className="text-xl font-black italic tracking-tighter text-[#D70051] font-headline"
            >
              ATEC Cafe
            </Link>
          </div>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-zinc-50 transition-colors active:scale-95">
              <span className="material-symbols-outlined text-zinc-600">
                notifications
              </span>
            </button>
            <button
              onClick={() => logout()}
              className="p-2 rounded-full hover:bg-zinc-50 transition-colors active:scale-95 lg:hidden"
            >
              <span className="material-symbols-outlined text-zinc-600">
                logout
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
