"use client";

import { useState } from "react";
import type { Order, OrderStatus } from "@/types";
import { formatDate } from "@/lib/utils";
import { updateOrderStatus } from "@/lib/firebase/firestore";
import { pushNotification } from "@/lib/firebase/realtime";
import { getNotificationMessage } from "@/lib/utils";
import StatusBadge from "@/components/ui/StatusBadge";

interface AdminOrderCardProps {
  order: Order;
}

export default function AdminOrderCard({ order }: AdminOrderCardProps) {
  const [loading, setLoading] = useState(false);

  async function handleStatusChange(newStatus: OrderStatus) {
    setLoading(true);
    try {
      await updateOrderStatus(order.id, newStatus);
      if (["preparing", "ready", "cancelled"].includes(newStatus)) {
        await pushNotification(order.userId, {
          orderId: order.id,
          status: newStatus,
          message: getNotificationMessage(newStatus),
          timestamp: Date.now(),
          read: false,
        });
      }
    } finally {
      setLoading(false);
    }
  }

  const actions: Record<string, { label: string; next: OrderStatus; style: string }[]> = {
    pending: [
      {
        label: "제조 시작",
        next: "preparing",
        style: "primary-gradient text-on-primary",
      },
      {
        label: "취소",
        next: "cancelled",
        style: "bg-error-container text-on-error-container",
      },
    ],
    preparing: [
      {
        label: "제조 완료",
        next: "ready",
        style: "primary-gradient text-on-primary",
      },
    ],
    ready: [
      {
        label: "픽업 완료",
        next: "completed",
        style: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
      },
    ],
  };

  const currentActions = actions[order.status] ?? [];

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm shadow-on-surface/5 space-y-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-headline font-bold text-on-surface">
            {order.userDisplayName}
          </p>
          <p className="text-xs text-on-surface-variant">
            #{order.id.slice(0, 8).toUpperCase()}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <p className="text-xs text-on-surface-variant">
        {formatDate(order.createdAt)}
      </p>

      <ul className="space-y-1">
        {order.items.map((item, i) => (
          <li key={i} className="text-sm text-on-surface">
            {item.quantity} × {item.name}
          </li>
        ))}
      </ul>

      {currentActions.length > 0 && (
        <div className="flex gap-2 pt-2">
          {currentActions.map((action) => (
            <button
              key={action.next}
              onClick={() => handleStatusChange(action.next)}
              disabled={loading}
              className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-bold transition-all active:scale-[0.97] disabled:opacity-50 ${action.style}`}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
