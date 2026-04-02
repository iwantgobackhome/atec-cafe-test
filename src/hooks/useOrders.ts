"use client";

import { useEffect, useState } from "react";
import { subscribeToUserOrders } from "@/lib/firebase/firestore";
import type { Order } from "@/types";

export function useOrders(userId: string | undefined) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    const unsub = subscribeToUserOrders(userId, (items) => {
      setOrders(items);
      setLoading(false);
    });
    return () => unsub();
  }, [userId]);

  return { orders, loading };
}
