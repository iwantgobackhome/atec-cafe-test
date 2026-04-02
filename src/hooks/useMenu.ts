"use client";

import { useEffect, useState } from "react";
import { subscribeToMenu } from "@/lib/firebase/firestore";
import type { MenuItem } from "@/types";

export function useMenu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToMenu((items) => {
      setMenuItems(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return { menuItems, loading };
}
