"use client";

import Image from "next/image";
import type { MenuItem } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-surface-container-low rounded-xl overflow-hidden hover:bg-surface-container-lowest transition-all duration-300 hover:shadow-2xl hover:shadow-on-surface/5 p-4">
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-6">
        {item.imageUrl ? (
          <Image
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            src={item.imageUrl}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-surface-container flex items-center justify-center">
            <span className="material-symbols-outlined text-5xl text-outline-variant">
              coffee
            </span>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <h3 className="font-headline font-bold text-on-surface text-lg">
          {item.name}
        </h3>
        <p className="text-on-surface-variant text-sm line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-primary font-headline font-extrabold text-lg">
            {formatPrice(item.price)}
          </span>
          <button
            onClick={() => addToCart(item)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold hover:opacity-90 active:scale-[0.97] transition-all"
          >
            <span className="material-symbols-outlined text-[16px]">
              add_shopping_cart
            </span>
            담기
          </button>
        </div>
      </div>
    </div>
  );
}
