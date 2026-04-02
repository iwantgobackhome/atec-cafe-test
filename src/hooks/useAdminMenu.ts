"use client";

import { useEffect, useState } from "react";
import { subscribeToAllMenu } from "@/lib/firebase/firestore";
import type { MenuItem } from "@/types";

export function useAdminMenu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToAllMenu((items) => {
      setMenuItems(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return { menuItems, loading };
}
