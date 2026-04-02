"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { useAdminMenu } from "@/hooks/useAdminMenu";
import { deleteMenuItem, updateMenuItem } from "@/lib/firebase/firestore";
import { formatPrice } from "@/lib/utils";
import MenuItemForm from "@/components/menu/MenuItemForm";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import type { MenuItem } from "@/types";

const categories = [
  { key: "all", label: "전체" },
  { key: "coffee", label: "커피" },
  { key: "beverage", label: "음료" },
  { key: "food", label: "푸드" },
  { key: "dessert", label: "디저트" },
];

const categoryLabels: Record<string, string> = {
  coffee: "커피",
  beverage: "음료",
  food: "푸드",
  dessert: "디저트",
};

export default function AdminMenuPage() {
  const { menuItems, loading } = useAdminMenu();
  const [activeCategory, setActiveCategory] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let items = menuItems;
    if (activeCategory !== "all")
      items = items.filter((i) => i.category === activeCategory);
    if (search.trim())
      items = items.filter((i) =>
        i.name.toLowerCase().includes(search.toLowerCase()),
      );
    return items;
  }, [menuItems, activeCategory, search]);

  const stats = useMemo(() => {
    const active = menuItems.filter((i) => i.available).length;
    const outOfStock = menuItems.filter((i) => !i.available).length;
    return { active, outOfStock, total: menuItems.length };
  }, [menuItems]);

  function openCreate() {
    setEditItem(null);
    setFormOpen(true);
  }

  function openEdit(item: MenuItem) {
    setEditItem(item);
    setFormOpen(true);
  }

  async function handleDelete(id: string) {
    if (!confirm("정말 이 메뉴를 삭제하시겠습니까?")) return;
    await deleteMenuItem(id);
  }

  async function handleToggle(id: string, current: boolean) {
    await updateMenuItem(id, { available: !current });
  }

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Header */}
      <section className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="font-headline text-4xl lg:text-5xl font-bold tracking-tight text-on-surface mb-2">
            메뉴 관리
          </h1>
          <p className="text-secondary font-body">
            메뉴 항목을 추가, 수정, 관리하세요.
          </p>
        </div>
        <Button onClick={openCreate} icon="add">
          메뉴 추가
        </Button>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-surface-container-low p-5 rounded-2xl">
          <span className="material-symbols-outlined text-primary text-[24px] mb-1 block">
            restaurant_menu
          </span>
          <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">
            활성 항목
          </p>
          <p className="font-headline font-extrabold text-2xl text-primary mt-1">
            {stats.active}
          </p>
        </div>
        <div className="bg-surface-container-low p-5 rounded-2xl">
          <span className="material-symbols-outlined text-error text-[24px] mb-1 block">
            error_outline
          </span>
          <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">
            품절
          </p>
          <p className="font-headline font-extrabold text-2xl text-error mt-1">
            {stats.outOfStock}
          </p>
        </div>
        <div className="bg-surface-container-low p-5 rounded-2xl">
          <span className="material-symbols-outlined text-tertiary text-[24px] mb-1 block">
            inventory_2
          </span>
          <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">
            전체
          </p>
          <p className="font-headline font-extrabold text-2xl text-on-surface mt-1">
            {stats.total}
          </p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px]">
            search
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="메뉴 검색..."
            className="w-full pl-12 pr-4 py-3 bg-surface-container-low rounded-xl border-0 text-sm text-on-surface placeholder:text-outline/60 focus:outline-none focus:bg-surface-container focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat.key
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner className="w-10 h-10" />
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-bold tracking-widest text-on-surface-variant uppercase">
                  <th className="px-6 py-4">메뉴</th>
                  <th className="px-6 py-4">카테고리</th>
                  <th className="px-6 py-4">가격</th>
                  <th className="px-6 py-4">판매</th>
                  <th className="px-6 py-4">관리</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-surface-container-low transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-surface-container shrink-0">
                          {item.imageUrl ? (
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              width={56}
                              height={56}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="material-symbols-outlined text-outline-variant">
                                coffee
                              </span>
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-on-surface">
                            {item.name}
                          </p>
                          <p className="text-xs text-on-surface-variant line-clamp-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-xs font-bold">
                        {categoryLabels[item.category] ?? item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-on-surface">
                      {formatPrice(item.price)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggle(item.id, item.available)}
                        className={`relative w-12 h-7 rounded-full transition-colors ${
                          item.available ? "bg-primary" : "bg-outline-variant"
                        }`}
                      >
                        <div
                          className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                            item.available ? "left-6" : "left-1"
                          }`}
                        />
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEdit(item)}
                          className="p-2 rounded-lg hover:bg-surface-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px] text-on-surface-variant hover:text-primary">
                            edit
                          </span>
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-lg hover:bg-error-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px] text-on-surface-variant hover:text-error">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-on-surface-variant">
                      메뉴 항목이 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <MenuItemForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        editItem={editItem}
      />
    </div>
  );
}
