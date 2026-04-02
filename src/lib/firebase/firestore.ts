import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "./config";
import type { MenuItem, Order, OrderItem } from "@/types";

// ─── Menu ───

export function subscribeToMenu(
  callback: (items: MenuItem[]) => void,
): () => void {
  const q = query(
    collection(getFirebaseDb(), "menuItems"),
    where("available", "==", true),
    orderBy("category"),
  );
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as MenuItem);
    callback(items);
  });
}

export function subscribeToAllMenu(
  callback: (items: MenuItem[]) => void,
): () => void {
  const q = query(collection(getFirebaseDb(), "menuItems"), orderBy("category"));
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as MenuItem);
    callback(items);
  });
}

export async function createMenuItem(
  data: Omit<MenuItem, "id" | "createdAt" | "updatedAt">,
) {
  return addDoc(collection(getFirebaseDb(), "menuItems"), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateMenuItem(
  id: string,
  data: Partial<Omit<MenuItem, "id" | "createdAt">>,
) {
  return updateDoc(doc(getFirebaseDb(), "menuItems", id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteMenuItem(id: string) {
  return deleteDoc(doc(getFirebaseDb(), "menuItems", id));
}

// ─── Orders ───

export async function createOrder(order: {
  userId: string;
  userDisplayName: string;
  items: OrderItem[];
  totalPrice: number;
}) {
  return addDoc(collection(getFirebaseDb(), "orders"), {
    ...order,
    status: "pending",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export function subscribeToUserOrders(
  userId: string,
  callback: (orders: Order[]) => void,
): () => void {
  const q = query(
    collection(getFirebaseDb(), "orders"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
  );
  return onSnapshot(q, (snap) => {
    const orders = snap.docs.map(
      (d) => ({ id: d.id, ...d.data() }) as Order,
    );
    callback(orders);
  });
}

export function subscribeToActiveOrders(
  callback: (orders: Order[]) => void,
): () => void {
  const q = query(
    collection(getFirebaseDb(), "orders"),
    where("status", "in", ["pending", "preparing", "ready"]),
    orderBy("createdAt", "asc"),
  );
  return onSnapshot(q, (snap) => {
    const orders = snap.docs.map(
      (d) => ({ id: d.id, ...d.data() }) as Order,
    );
    callback(orders);
  });
}

export async function updateOrderStatus(
  orderId: string,
  status: string,
) {
  return updateDoc(doc(getFirebaseDb(), "orders", orderId), {
    status,
    updatedAt: serverTimestamp(),
  });
}
