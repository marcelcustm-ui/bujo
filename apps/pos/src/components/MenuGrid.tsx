import React, { useState } from "react";
import { products } from "../data/mock";
import type { Product } from "../data/mock";
import { CategoryTabs } from "./CategoryTabs";
import { ProductCard } from "./ProductCard";

interface MenuGridProps {
  onAddToCart: (product: Product) => void;
}

export function MenuGrid({ onAddToCart }: MenuGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.categoryId === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex-shrink-0 space-y-4 mb-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-h3 text-navy-900">Menu Warung Bujo</h1>
            <p className="text-sm text-slate-400">Lalapan Terpedas se-Malang! 🔥</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="menu-search"
                type="text"
                placeholder="Cari menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-body w-64 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Category tabs */}
        <CategoryTabs activeCategory={activeCategory} onSelect={setActiveCategory} />
      </div>

      {/* Product grid */}
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAddToCart} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <span className="text-5xl mb-4">🍽️</span>
            <p className="text-lg font-medium">Menu tidak ditemukan</p>
            <p className="text-sm">Coba kata kunci lain atau pilih kategori berbeda</p>
          </div>
        )}
      </div>
    </div>
  );
}
