"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useOrders } from "@/hooks/useOrders";
import Navbar from "@/components/layout/Navbar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import OrderCard from "@/components/orders/OrderCard";
import Spinner from "@/components/ui/Spinner";

type Filter = "all" | "active" | "done";

export default function OrdersPage() {
  const { firebaseUser, loading: authLoading } = useAuth();
  const { orders, loading: ordersLoading } = useOrders(firebaseUser?.uid);
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (!authLoading && !firebaseUser) router.replace("/login");
  }, [authLoading, firebaseUser, router]);

  const filtered = useMemo(() => {
    if (filter === "active")
      return orders.filter((o) =>
        ["pending", "preparing", "ready"].includes(o.status),
      );
    if (filter === "done")
      return orders.filter((o) =>
        ["completed", "cancelled"].includes(o.status),
      );
    return orders;
  }, [orders, filter]);

  if (authLoading || !firebaseUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="w-10 h-10" />
      </div>
    );
  }

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "전체" },
    { key: "active", label: "진행 중" },
    { key: "done", label: "완료" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-24 pb-24 md:pb-12 px-6 lg:px-12 max-w-[1200px] mx-auto">
        {/* Header */}
        <section className="mb-10">
          <p className="text-xs font-bold tracking-widest text-on-surface-variant uppercase mb-2">
            주문 이력
          </p>
          <h1 className="font-headline text-5xl font-bold tracking-tight text-on-surface mb-2">
            주문 내역
          </h1>
          <p className="text-secondary font-body">
            주문 현황을 확인하고 추적하세요.
          </p>
        </section>

        {/* Filters */}
        <div className="flex gap-3 mb-8">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === f.key
                  ? "bg-primary text-on-primary shadow-lg shadow-primary/20"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Order list */}
        {ordersLoading ? (
          <div className="flex justify-center py-20">
            <Spinner className="w-10 h-10" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-on-surface-variant">
            <span className="material-symbols-outlined text-5xl mb-4 block">
              receipt_long
            </span>
            <p className="text-lg">아직 주문이 없습니다.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </main>

      <MobileBottomNav />
    </div>
  );
}
