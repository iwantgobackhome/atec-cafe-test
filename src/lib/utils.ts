import { Timestamp } from "firebase/firestore";
import type { OrderStatus } from "@/types";

export function formatPrice(price: number): string {
  return `₩${price.toLocaleString("ko-KR")}`;
}

export function formatDate(timestamp: Timestamp | Date | number): string {
  const date =
    timestamp instanceof Timestamp
      ? timestamp.toDate()
      : timestamp instanceof Date
        ? timestamp
        : new Date(timestamp);

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMs / 3600000);

  if (diffMin < 1) return "방금 전";
  if (diffMin < 60) return `${diffMin}분 전`;
  if (diffHour < 24) return `${diffHour}시간 전`;

  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  const timeStr = date.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  if (isToday) return `오늘 ${timeStr}`;
  if (isYesterday) return `어제 ${timeStr}`;
  return date.toLocaleDateString("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function getStatusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    pending: "접수 대기",
    preparing: "제조 중",
    ready: "준비 완료",
    completed: "완료",
    cancelled: "취소됨",
  };
  return labels[status];
}

export function getNotificationMessage(status: OrderStatus): string {
  const messages: Record<string, string> = {
    preparing: "주문하신 음료를 제조 중입니다.",
    ready: "주문하신 음료가 준비되었습니다! 픽업해 주세요.",
    cancelled: "주문이 취소되었습니다.",
  };
  return messages[status] ?? `주문 상태가 '${getStatusLabel(status)}'(으)로 변경되었습니다.`;
}
