"use client";

import { useState, useEffect, type FormEvent } from "react";
import type { MenuItem } from "@/types";
import { createMenuItem, updateMenuItem } from "@/lib/firebase/firestore";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface MenuItemFormProps {
  open: boolean;
  onClose: () => void;
  editItem?: MenuItem | null;
}

const categoryOptions = [
  { value: "coffee", label: "커피" },
  { value: "beverage", label: "음료" },
  { value: "food", label: "푸드" },
  { value: "dessert", label: "디저트" },
];

export default function MenuItemForm({
  open,
  onClose,
  editItem,
}: MenuItemFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("coffee");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [available, setAvailable] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setPrice(String(editItem.price));
      setCategory(editItem.category);
      setDescription(editItem.description);
      setImageUrl(editItem.imageUrl);
      setAvailable(editItem.available);
    } else {
      setName("");
      setPrice("");
      setCategory("coffee");
      setDescription("");
      setImageUrl("");
      setAvailable(true);
    }
  }, [editItem, open]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const data = {
      name,
      price: parseInt(price, 10),
      category: category as MenuItem["category"],
      description,
      imageUrl,
      available,
    };

    try {
      if (editItem) {
        await updateMenuItem(editItem.id, data);
      } else {
        await createMenuItem(data);
      }
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} className="w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <h2 className="font-headline text-2xl font-bold text-on-surface">
          {editItem ? "메뉴 수정" : "메뉴 추가"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="메뉴 이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="아메리카노"
            required
          />
          <Input
            label="가격 (원)"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="4500"
            required
            min="0"
          />
        </div>

        <div className="group flex items-stretch gap-0">
          <div className="w-1 rounded-full bg-transparent group-focus-within:bg-primary transition-colors shrink-0" />
          <div className="flex-1 flex flex-col gap-1.5 pl-4">
            <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase font-label">
              카테고리
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-surface-container border-0 rounded-lg px-4 py-3 text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors font-body text-sm"
            >
              {categoryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="group flex items-stretch gap-0">
          <div className="w-1 rounded-full bg-transparent group-focus-within:bg-primary transition-colors shrink-0" />
          <div className="flex-1 flex flex-col gap-1.5 pl-4">
            <label className="text-xs font-bold tracking-widest text-on-surface-variant uppercase font-label">
              설명
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full bg-surface-container border-0 rounded-lg px-4 py-3 text-on-surface placeholder:text-outline/60 focus:outline-none focus:bg-surface-container-high transition-colors font-body text-sm resize-none"
              placeholder="메뉴에 대한 설명을 입력하세요"
            />
          </div>
        </div>

        <Input
          label="이미지 URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://..."
        />

        {/* Available toggle */}
        <div className="flex items-center justify-between pl-5">
          <span className="text-sm font-medium text-on-surface">
            판매 가능
          </span>
          <button
            type="button"
            onClick={() => setAvailable(!available)}
            className={`relative w-12 h-7 rounded-full transition-colors ${
              available ? "bg-primary" : "bg-outline-variant"
            }`}
          >
            <div
              className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                available ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={submitting} className="flex-1">
            {submitting
              ? "저장 중..."
              : editItem
                ? "변경 저장"
                : "메뉴 추가"}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            취소
          </Button>
        </div>
      </form>
    </Modal>
  );
}
