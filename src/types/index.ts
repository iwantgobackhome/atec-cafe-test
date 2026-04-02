import { Timestamp } from "firebase/firestore";

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: "user" | "admin";
  createdAt: Timestamp;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // integer KRW
  category: "coffee" | "beverage" | "food" | "dessert";
  imageUrl: string;
  available: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export type OrderStatus =
  | "pending"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled";

export interface Order {
  id: string;
  userId: string;
  userDisplayName: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface OrderNotification {
  id?: string;
  orderId: string;
  status: string;
  message: string;
  timestamp: number;
  read: boolean;
}
