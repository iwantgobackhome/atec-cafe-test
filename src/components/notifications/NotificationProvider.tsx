"use client";

import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/hooks/useNotifications";
import Toast from "@/components/ui/Toast";

export default function NotificationProvider() {
  const { firebaseUser } = useAuth();
  const { latestToast, dismissToast } = useNotifications(firebaseUser?.uid);

  if (!latestToast) return null;

  return <Toast message={latestToast} onClose={dismissToast} />;
}
