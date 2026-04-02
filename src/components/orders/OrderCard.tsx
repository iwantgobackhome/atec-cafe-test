import type { Order } from "@/types";
import { formatPrice, formatDate } from "@/lib/utils";
import StatusBadge from "@/components/ui/StatusBadge";

interface OrderCardProps {
  order: Order;
}

export default function OrderCard({ order }: OrderCardProps) {
  const statusIcons: Record<string, { icon: string; bg: string }> = {
    pending: { icon: "schedule", bg: "bg-surface-container-high" },
    preparing: { icon: "local_fire_department", bg: "bg-secondary-fixed" },
    ready: { icon: "check_circle", bg: "bg-tertiary-fixed" },
    completed: { icon: "done_all", bg: "bg-secondary-container" },
    cancelled: { icon: "cancel", bg: "bg-error-container" },
  };

  const { icon, bg } = statusIcons[order.status] ?? statusIcons.pending;
  const isInactive = order.status === "completed" || order.status === "cancelled";

  return (
    <div
      className={`bg-surface-container-lowest hover:bg-surface-container-low p-5 rounded-2xl flex flex-col md:flex-row md:items-center gap-4 shadow-sm shadow-on-surface/5 transition-colors ${
        isInactive ? "opacity-60" : ""
      }`}
    >
      {/* Status icon */}
      <div
        className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shrink-0`}
      >
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <span className="font-headline font-bold text-on-surface">
            #{order.id.slice(0, 8).toUpperCase()}
          </span>
          <StatusBadge status={order.status} />
        </div>
        <p className="text-xs text-on-surface-variant">
          {formatDate(order.createdAt)}
        </p>
        <p className="text-sm text-on-surface-variant mt-1 line-clamp-1">
          {order.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}
        </p>
      </div>

      {/* Price */}
      <div className="text-right shrink-0">
        <p className="font-headline font-extrabold text-lg text-on-surface">
          {formatPrice(order.totalPrice)}
        </p>
      </div>
    </div>
  );
}
