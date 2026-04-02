"use client";

import { useEffect, useState, useMemo } from "react";
import { subscribeToActiveOrders } from "@/lib/firebase/firestore";
import type { Order } from "@/types";

export function useAdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToActiveOrders((items) => {
      setOrders(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const grouped = useMemo(() => {
    const pending = orders.filter((o) => o.status === "pending");
    const preparing = orders.filter((o) => o.status === "preparing");
    const ready = orders.filter((o) => o.status === "ready");
    return { pending, preparing, ready };
  }, [orders]);

  return { ...grouped, loading };
}
