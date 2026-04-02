"use client";

import { useEffect, useState, useCallback } from "react";
import { subscribeToNotifications } from "@/lib/firebase/realtime";
import type { OrderNotification } from "@/types";

export function useNotifications(userId: string | undefined) {
  const [notifications, setNotifications] = useState<
    (OrderNotification & { id: string })[]
  >([]);
  const [latestToast, setLatestToast] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    const unsub = subscribeToNotifications(userId, (notif) => {
      setNotifications((prev) => [notif, ...prev]);
      if (!notif.read) {
        setLatestToast(notif.message);
      }
    });
    return () => unsub();
  }, [userId]);

  const dismissToast = useCallback(() => setLatestToast(null), []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return { notifications, unreadCount, latestToast, dismissToast };
}
