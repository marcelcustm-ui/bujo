import React, { useState, useCallback } from "react";
import { MenuGrid } from "./components/MenuGrid";
import { CartPanel } from "./components/CartPanel";
import { PaymentModal } from "./components/PaymentModal";
import type { Product, CartItem } from "./data/mock";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<"dine_in" | "take_away">("dine_in");
  const [showPayment, setShowPayment] = useState(false);
  const [orderCount, setOrderCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const addToCart = useCallback((product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, notes: "" }];
    });
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;

  const handleConfirmPayment = useCallback((_method: string, _amountPaid: number) => {
    setShowPayment(false);
    setOrderCount((c) => c + 1);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
      setCartItems([]);
    }, 2500);
  }, []);

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Left: Menu Area */}
      <div className="flex-1 flex flex-col p-5 overflow-hidden">
        {/* Top status bar */}
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-900 to-navy-700 flex items-center justify-center shadow-navy">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <div>
              <h1 className="font-bold text-navy-900 text-lg leading-tight">Warung Bujo</h1>
              <p className="text-[11px] text-slate-400">POS System • Kasir</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-100 shadow-card">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-sm text-slate-600 font-medium">Online</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-white border border-slate-100 shadow-card">
              <span className="text-sm font-semibold text-navy-900">
                📋 Pesanan Hari Ini: <span className="text-amber-600">{orderCount}</span>
              </span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-navy-900 text-white shadow-navy">
              <span className="text-sm font-medium">
                {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>
          </div>
        </div>

        {/* Menu grid */}
        <div className="flex-1 overflow-hidden">
          <MenuGrid onAddToCart={addToCart} />
        </div>
      </div>

      {/* Right: Cart Panel */}
      <CartPanel
        items={cartItems}
        orderType={orderType}
        onOrderTypeChange={setOrderType}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={() => setShowPayment(true)}
        onClearCart={clearCart}
      />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        total={total}
        onConfirmPayment={handleConfirmPayment}
      />

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] animate-slide-up">
          <div className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-emerald-500 text-white shadow-lg">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">✓</div>
            <div>
              <p className="font-bold">Pembayaran Berhasil!</p>
              <p className="text-sm opacity-90">Pesanan #{orderCount} telah dicatat</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
