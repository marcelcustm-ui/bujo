import React from "react";
import type { Product } from "../data/mock";
import { formatRupiah } from "../data/mock";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const spicyLabels: Record<number, string> = {
    1: "Mild",
    2: "Sedang",
    3: "Pedas",
    4: "Ekstra Pedas",
    5: "Gila Pedas!",
  };

  const spicyColors: Record<number, string> = {
    1: "bg-yellow-100 text-yellow-700",
    2: "bg-orange-100 text-orange-600",
    3: "bg-orange-200 text-orange-700",
    4: "bg-red-100 text-red-600",
    5: "bg-red-200 text-red-700 animate-pulse-soft",
  };

  return (
    <button
      id={`product-card-${product.id}`}
      onClick={() => product.isAvailable && onAdd(product)}
      disabled={!product.isAvailable}
      className={`relative flex flex-col items-center p-4 rounded-2xl border transition-all duration-200 min-h-[160px] w-full text-left group ${
        product.isAvailable
          ? "bg-white border-slate-100 hover:border-amber-300 hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0 active:shadow-card cursor-pointer"
          : "bg-slate-50 border-slate-100 opacity-50 cursor-not-allowed"
      }`}
    >
      {/* Spicy badge */}
      {product.spicyLevel > 0 && (
        <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${spicyColors[product.spicyLevel]}`}>
          {"🌶️".repeat(Math.min(product.spicyLevel, 3))} {spicyLabels[product.spicyLevel]}
        </div>
      )}

      {/* Unavailable overlay */}
      {!product.isAvailable && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-900/10">
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">Habis</span>
        </div>
      )}

      {/* Emoji icon */}
      <div className="text-4xl mt-1 mb-2 group-hover:scale-110 transition-transform duration-200">
        {product.image}
      </div>

      {/* Name */}
      <h3 className="text-sm font-semibold text-navy-900 text-center leading-tight mb-1 line-clamp-2">
        {product.name}
      </h3>

      {/* Price */}
      <p className="text-base font-bold text-amber-600 mt-auto">
        {formatRupiah(product.price)}
      </p>

      {/* Add hint */}
      {product.isAvailable && (
        <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-navy-900 text-white flex items-center justify-center text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-navy">
          +
        </div>
      )}
    </button>
  );
}
