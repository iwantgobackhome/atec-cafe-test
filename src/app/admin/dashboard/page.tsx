"use client";

import { useAdminOrders } from "@/hooks/useAdminOrders";
import AdminOrderCard from "@/components/admin/AdminOrderCard";
import Spinner from "@/components/ui/Spinner";

const columns = [
  {
    key: "pending" as const,
    title: "접수 대기",
    dotColor: "bg-amber-400",
  },
  {
    key: "preparing" as const,
    title: "제조 중",
    dotColor: "bg-blue-400",
  },
  {
    key: "ready" as const,
    title: "준비 완료",
    dotColor: "bg-emerald-400",
  },
];

export default function AdminDashboardPage() {
  const { pending, preparing, ready, loading } = useAdminOrders();

  const groups = { pending, preparing, ready };

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Header */}
      <section className="mb-10">
        <h1 className="font-headline text-4xl lg:text-5xl font-bold tracking-tight text-on-surface mb-2">
          실시간 주문 현황
        </h1>
        <p className="text-secondary font-body">
          현재 진행 중인 주문을 실시간으로 관리하세요.
        </p>
      </section>

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner className="w-10 h-10" />
        </div>
      ) : (
        <>
          {/* Kanban */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {columns.map((col) => {
              const orders = groups[col.key];
              return (
                <div key={col.key}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-3 h-3 rounded-full ${col.dotColor}`} />
                    <h2 className="font-headline font-bold text-on-surface">
                      {col.title}
                    </h2>
                    <span className="bg-surface-container-high text-on-surface-variant text-xs font-bold px-2 py-0.5 rounded-full">
                      {orders.length}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {orders.length === 0 ? (
                      <div className="text-center py-12 text-on-surface-variant bg-surface-container-low rounded-2xl">
                        <p className="text-sm">주문 없음</p>
                      </div>
                    ) : (
                      orders.map((order) => (
                        <AdminOrderCard key={order.id} order={order} />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: "timer",
                label: "접수 대기",
                value: `${pending.length}건`,
              },
              {
                icon: "local_fire_department",
                label: "제조 중",
                value: `${preparing.length}건`,
              },
              {
                icon: "check_circle",
                label: "준비 완료",
                value: `${ready.length}건`,
              },
              {
                icon: "trending_up",
                label: "전체 활성",
                value: `${pending.length + preparing.length + ready.length}건`,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-container-low p-5 rounded-2xl"
              >
                <span className="material-symbols-outlined text-primary text-[24px] mb-2 block">
                  {stat.icon}
                </span>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">
                  {stat.label}
                </p>
                <p className="font-headline font-extrabold text-2xl text-on-surface mt-1">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
