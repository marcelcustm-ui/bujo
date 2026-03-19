import React from "react";
import { categories } from "../data/mock";

interface CategoryTabsProps {
  activeCategory: string;
  onSelect: (categoryId: string) => void;
}

export function CategoryTabs({ activeCategory, onSelect }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {categories.map((cat) => {
        const isActive = cat.id === activeCategory;
        return (
          <button
            key={cat.id}
            id={`category-tab-${cat.id}`}
            onClick={() => onSelect(cat.id)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-body whitespace-nowrap min-h-touch transition-all duration-200 ${
              isActive
                ? "bg-navy-900 text-white shadow-navy"
                : "bg-white text-slate-600 border border-slate-100 hover:bg-navy-50 hover:text-navy-900 hover:border-navy-200"
            }`}
          >
            <span className="text-xl">{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
