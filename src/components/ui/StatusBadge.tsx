import type { OrderStatus } from "@/types";
import { getStatusLabel } from "@/lib/utils";

const statusStyles: Record<OrderStatus, string> = {
  pending: "bg-surface-container-high text-on-surface-variant",
  preparing: "bg-secondary-fixed text-on-secondary-fixed-variant",
  ready: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
  completed: "bg-secondary-container text-on-secondary-container opacity-60",
  cancelled: "bg-error-container text-on-error-container",
};

interface StatusBadgeProps {
  status: OrderStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${statusStyles[status]}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}
