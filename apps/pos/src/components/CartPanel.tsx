import React from "react";
import type { CartItem } from "../data/mock";
import { formatRupiah } from "../data/mock";

interface CartPanelProps {
  items: CartItem[];
  orderType: "dine_in" | "take_away";
  onOrderTypeChange: (type: "dine_in" | "take_away") => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  onClearCart: () => void;
}

export function CartPanel({
  items,
  orderType,
  onOrderTypeChange,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onClearCart,
}: CartPanelProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.11); // PPN 11%
  const total = subtotal + tax;

  return (
    <div className="w-[380px] flex-shrink-0 h-full bg-white border-l border-slate-100 flex flex-col shadow-sm">
      {/* Header */}
      <div className="flex-shrink-0 px-5 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-h4 text-navy-900 font-bold">Pesanan</h2>
          {items.length > 0 && (
            <button
              id="clear-cart-btn"
              onClick={onClearCart}
              className="text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
            >
              Hapus Semua
            </button>
          )}
        </div>

        {/* Order Type Toggle */}
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            id="order-type-dine-in"
            onClick={() => onOrderTypeChange("dine_in")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
              orderType === "dine_in"
                ? "bg-navy-900 text-white shadow-navy"
                : "text-slate-500 hover:text-navy-900"
            }`}
          >
            🪑 Dine In
          </button>
          <button
            id="order-type-take-away"
            onClick={() => onOrderTypeChange("take_away")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
              orderType === "take_away"
                ? "bg-navy-900 text-white shadow-navy"
                : "text-slate-500 hover:text-navy-900"
            }`}
          >
            🛍️ Take Away
          </button>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-5 py-3">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <span className="text-5xl mb-3">🛒</span>
            <p className="font-medium">Belum ada pesanan</p>
            <p className="text-sm">Tap menu untuk menambahkan</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 animate-fade-in"
              >
                <span className="text-2xl flex-shrink-0">{item.product.image}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy-900 truncate">{item.product.name}</p>
                  <p className="text-sm font-bold text-amber-600">{formatRupiah(item.product.price)}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() =>
                      item.quantity === 1
                        ? onRemoveItem(item.product.id)
                        : onUpdateQuantity(item.product.id, -1)
                    }
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-navy-900 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-all font-bold"
                  >
                    {item.quantity === 1 ? "×" : "−"}
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-navy-900">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, 1)}
                    className="w-8 h-8 rounded-lg bg-navy-900 text-white flex items-center justify-center hover:bg-navy-800 transition-all font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary & Checkout */}
      {items.length > 0 && (
        <div className="flex-shrink-0 border-t border-slate-100 px-5 py-4 space-y-3 bg-white">
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} item)</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-500">
              <span>PPN (11%)</span>
              <span>{formatRupiah(tax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-navy-900 pt-2 border-t border-slate-100">
              <span>Total</span>
              <span className="text-amber-600">{formatRupiah(total)}</span>
            </div>
          </div>

          <button
            id="checkout-btn"
            onClick={onCheckout}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-navy-900 font-bold text-lg hover:from-amber-400 hover:to-amber-300 active:from-amber-600 active:to-amber-500 transition-all duration-200 shadow-md hover:shadow-glow-amber min-h-touch"
          >
            💳 Bayar {formatRupiah(total)}
          </button>
        </div>
      )}
    </div>
  );
}
