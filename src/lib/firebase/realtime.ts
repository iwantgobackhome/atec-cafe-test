import {
  ref,
  push,
  onChildAdded,
  update,
  query,
  orderByChild,
  equalTo,
  get,
} from "firebase/database";
import { getFirebaseRtdb } from "./config";
import type { OrderNotification } from "@/types";

export function pushNotification(
  userId: string,
  notification: Omit<OrderNotification, "id">,
) {
  const rtdb = getFirebaseRtdb();
  if (!rtdb) return Promise.resolve(null);
  return push(ref(rtdb, `notifications/${userId}`), notification);
}

export function subscribeToNotifications(
  userId: string,
  callback: (notification: OrderNotification & { id: string }) => void,
): () => void {
  const rtdb = getFirebaseRtdb();
  if (!rtdb) return () => {};
  const notifRef = ref(rtdb, `notifications/${userId}`);
  const unsub = onChildAdded(notifRef, (snap) => {
    callback({ id: snap.key!, ...snap.val() } as OrderNotification & {
      id: string;
    });
  });
  return () => unsub();
}

export async function getUnreadCount(userId: string): Promise<number> {
  const rtdb = getFirebaseRtdb();
  if (!rtdb) return 0;
  const q = query(
    ref(rtdb, `notifications/${userId}`),
    orderByChild("read"),
    equalTo(false),
  );
  const snap = await get(q);
  return snap.exists() ? Object.keys(snap.val()).length : 0;
}

export function markNotificationRead(userId: string, notificationId: string) {
  const rtdb = getFirebaseRtdb();
  if (!rtdb) return Promise.resolve();
  return update(ref(rtdb, `notifications/${userId}/${notificationId}`), {
    read: true,
  });
}
