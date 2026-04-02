"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useMenu } from "@/hooks/useMenu";
import Navbar from "@/components/layout/Navbar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import MenuGrid from "@/components/menu/MenuGrid";
import Cart from "@/components/orders/Cart";
import Spinner from "@/components/ui/Spinner";

const categories = [
  { key: "all", label: "전체", icon: "apps" },
  { key: "coffee", label: "커피", icon: "coffee" },
  { key: "beverage", label: "음료", icon: "local_bar" },
  { key: "food", label: "푸드", icon: "restaurant" },
  { key: "dessert", label: "디저트", icon: "cake" },
] as const;

export default function MenuPage() {
  const { firebaseUser, loading: authLoading } = useAuth();
  const { menuItems, loading: menuLoading } = useMenu();
  const { totalItems } = useCart();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !firebaseUser) router.replace("/login");
  }, [authLoading, firebaseUser, router]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [menuItems, activeCategory]);

  if (authLoading || !firebaseUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-24 pb-24 md:pb-12 px-6 lg:px-12 max-w-[1600px] mx-auto flex gap-10">
        {/* Menu content */}
        <div className="flex-grow">
          {/* Hero */}
          <section className="mb-12">
            <h1 className="font-headline text-5xl font-bold tracking-tight text-on-surface mb-2">
              오늘의 메뉴.
            </h1>
            <p className="text-secondary font-body">
              생산성을 높여줄 완벽한 한 잔을 찾아보세요.
            </p>
          </section>

          {/* Category tabs */}
          <div className="flex gap-3 mb-10 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-6 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-all ${
                  activeCategory === cat.key
                    ? "bg-primary text-on-primary shadow-lg shadow-primary/20"
                    : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={
                    activeCategory === cat.key
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                >
                  {cat.icon}
                </span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          {menuLoading ? (
            <div className="flex justify-center py-20">
              <Spinner className="w-10 h-10" />
            </div>
          ) : (
            <MenuGrid items={filtered} />
          )}
        </div>

        {/* Desktop Cart sidebar */}
        <div className="hidden xl:flex flex-col w-[400px] h-[calc(100vh-120px)] sticky top-24 bg-surface-container-lowest rounded-2xl shadow-xl p-8">
          <Cart />
        </div>
      </main>

      {/* Mobile cart FAB */}
      <button
        onClick={() => setCartOpen(true)}
        className="xl:hidden fixed bottom-20 md:bottom-6 right-6 bg-primary text-on-primary w-16 h-16 rounded-full shadow-2xl shadow-primary/30 flex items-center justify-center active:scale-95 transition-transform z-40"
      >
        <span className="material-symbols-outlined text-[28px]">
          shopping_cart
        </span>
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-error text-on-error text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Mobile cart drawer */}
      {cartOpen && (
        <div className="xl:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] bg-surface-container-lowest rounded-t-3xl p-6 overflow-y-auto">
            <div className="w-12 h-1.5 bg-outline-variant/40 rounded-full mx-auto mb-4" />
            <Cart />
          </div>
        </div>
      )}

      <MobileBottomNav />
    </div>
  );
}
