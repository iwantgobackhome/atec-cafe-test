"use client";

import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/types";

interface OrderConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  items: CartItem[];
  totalPrice: number;
  confirming: boolean;
}

export default function OrderConfirmModal({
  open,
  onClose,
  onConfirm,
  items,
  totalPrice,
  confirming,
}: OrderConfirmModalProps) {
  return (
    <Modal open={open} onClose={onClose} className="w-full max-w-md">
      <div className="p-8">
        <h3 className="font-headline text-xl font-bold text-on-surface mb-1">
          주문 확인
        </h3>
        <p className="text-sm text-on-surface-variant mb-6">
          아래 주문 내역을 확인해 주세요
        </p>

        <div className="space-y-3 mb-6">
          {items.map((ci) => (
            <div
              key={ci.menuItem.id}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-sm text-on-surface-variant font-bold w-6 text-center shrink-0">
                  {ci.quantity}×
                </span>
                <span className="text-sm text-on-surface truncate">
                  {ci.menuItem.name}
                </span>
              </div>
              <span className="text-sm text-on-surface font-medium shrink-0 ml-4">
                {formatPrice(ci.menuItem.price * ci.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center py-4 border-t border-outline-variant/20 mb-6">
          <span className="text-sm text-on-surface-variant font-medium">
            합계
          </span>
          <span className="text-primary font-headline font-extrabold text-xl">
            {formatPrice(totalPrice)}
          </span>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={onClose}
            variant="secondary"
            className="flex-1 py-3"
          >
            취소
          </Button>
          <Button
            onClick={onConfirm}
            disabled={confirming}
            icon="check"
            className="flex-1 py-3"
          >
            {confirming ? "주문 중..." : "주문하기"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
