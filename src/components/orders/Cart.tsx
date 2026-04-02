"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { createOrder } from "@/lib/firebase/firestore";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";
import OrderConfirmModal from "@/components/orders/OrderConfirmModal";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } = useCart();
  const { firebaseUser, userProfile } = useAuth();
  const [ordering, setOrdering] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  async function handleConfirmedOrder() {
    if (!firebaseUser || items.length === 0) return;
    setOrdering(true);
    try {
      await createOrder({
        userId: firebaseUser.uid,
        userDisplayName: userProfile?.displayName ?? firebaseUser.email ?? "사용자",
        items: items.map((ci) => ({
          menuItemId: ci.menuItem.id,
          name: ci.menuItem.name,
          price: ci.menuItem.price,
          quantity: ci.quantity,
        })),
        totalPrice,
      });
      setShowConfirm(false);
      clearCart();
      setToast("주문이 접수되었습니다!");
    } catch {
      setToast("주문에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      setOrdering(false);
    }
  }

  return (
    <>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <OrderConfirmModal
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirmedOrder}
        items={items}
        totalPrice={totalPrice}
        confirming={ordering}
      />

      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline font-bold text-xl text-on-surface">
            장바구니
          </h2>
          {totalItems > 0 && (
            <span className="bg-primary text-on-primary text-xs font-bold px-2.5 py-1 rounded-full">
              {totalItems}
            </span>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-on-surface-variant py-12">
            <span className="material-symbols-outlined text-5xl mb-3">
              shopping_cart
            </span>
            <p className="text-sm">장바구니가 비어있습니다</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto space-y-4 mb-6">
              {items.map((ci) => (
                <div
                  key={ci.menuItem.id}
                  className="flex items-center gap-4 bg-surface-container-low rounded-xl p-3"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-surface-container shrink-0">
                    {ci.menuItem.imageUrl ? (
                      <Image
                        src={ci.menuItem.imageUrl}
                        alt={ci.menuItem.name}
                        className="w-full h-full object-cover"
                        width={64}
                        height={64}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-outline-variant">
                          coffee
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-on-surface truncate">
                      {ci.menuItem.name}
                    </p>
                    <p className="text-primary text-sm font-bold">
                      {formatPrice(ci.menuItem.price * ci.quantity)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(ci.menuItem.id, ci.quantity - 1)
                      }
                      className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        remove
                      </span>
                    </button>
                    <span className="text-sm font-bold w-5 text-center">
                      {ci.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(ci.menuItem.id, ci.quantity + 1)
                      }
                      className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        add
                      </span>
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(ci.menuItem.id)}
                    className="p-1.5 rounded-full hover:bg-error-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px] text-on-surface-variant hover:text-error">
                      delete
                    </span>
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-outline-variant/20 pt-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-on-surface-variant">합계</span>
                <span className="text-primary font-headline font-extrabold text-2xl">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <Button
                onClick={() => setShowConfirm(true)}
                disabled={ordering}
                icon="arrow_forward"
                className="w-full py-4"
              >
                {ordering ? "주문 중..." : "주문하기"}
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
