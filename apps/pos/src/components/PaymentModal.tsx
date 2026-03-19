import React, { useState } from "react";
import { formatRupiah } from "../data/mock";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onConfirmPayment: (method: string, amountPaid: number) => void;
}

type PaymentMethod = "cash" | "qris" | "ewallet";

export function PaymentModal({ isOpen, onClose, total, onConfirmPayment }: PaymentModalProps) {
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [cashAmount, setCashAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const cashValue = parseInt(cashAmount) || 0;
  const change = cashValue - total;

  const quickCashAmounts = [
    Math.ceil(total / 10000) * 10000,
    Math.ceil(total / 50000) * 50000,
    Math.ceil(total / 100000) * 100000,
    50000,
    100000,
    200000,
  ].filter((v, i, a) => a.indexOf(v) === i && v >= total).slice(0, 4);

  const handleConfirm = () => {
    if (method === "cash" && cashValue < total) return;
    setIsProcessing(true);
    setTimeout(() => {
      onConfirmPayment(method, method === "cash" ? cashValue : total);
      setIsProcessing(false);
      setCashAmount("");
      setMethod("cash");
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl animate-slide-up">
        {/* Processing overlay */}
        {isProcessing && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 rounded-2xl">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-amber-500 to-amber-300 flex items-center justify-center animate-bounce-subtle mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <p className="text-lg font-bold text-navy-900">Memproses Pembayaran...</p>
          </div>
        )}

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-h4 text-navy-900 font-bold">Pembayaran</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all"
          >
            ✕
          </button>
        </div>

        {/* Total */}
        <div className="px-6 py-4 bg-gradient-to-r from-navy-900 to-navy-800 text-white">
          <p className="text-sm opacity-70">Total Pembayaran</p>
          <p className="text-3xl font-bold text-amber-400 mt-1">{formatRupiah(total)}</p>
        </div>

        {/* Payment Method Selector */}
        <div className="px-6 py-4 space-y-4">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Metode Pembayaran</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: "cash" as PaymentMethod, label: "Tunai", icon: "💵", desc: "Uang Tunai" },
              { id: "qris" as PaymentMethod, label: "QRIS", icon: "📱", desc: "Scan QR" },
              { id: "ewallet" as PaymentMethod, label: "E-Wallet", icon: "💳", desc: "GoPay, OVO" },
            ].map((pm) => (
              <button
                key={pm.id}
                id={`payment-method-${pm.id}`}
                onClick={() => setMethod(pm.id)}
                className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-200 min-h-touch ${
                  method === pm.id
                    ? "border-amber-400 bg-amber-50 shadow-md"
                    : "border-slate-100 hover:border-navy-200 hover:bg-slate-50"
                }`}
              >
                <span className="text-2xl mb-1">{pm.icon}</span>
                <span className="text-sm font-bold text-navy-900">{pm.label}</span>
                <span className="text-[10px] text-slate-400">{pm.desc}</span>
              </button>
            ))}
          </div>

          {/* Cash input */}
          {method === "cash" && (
            <div className="space-y-3 animate-slide-up">
              <div>
                <label className="text-sm font-medium text-navy-900 mb-1 block">Jumlah Uang Diterima</label>
                <input
                  id="cash-amount-input"
                  type="number"
                  value={cashAmount}
                  onChange={(e) => setCashAmount(e.target.value)}
                  placeholder={formatRupiah(total)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xl font-bold text-navy-900 text-center focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                />
              </div>

              {/* Quick amounts */}
              <div className="flex flex-wrap gap-2">
                {quickCashAmounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setCashAmount(String(amt))}
                    className="px-4 py-2 rounded-lg bg-slate-100 text-sm font-semibold text-navy-900 hover:bg-navy-100 transition-all"
                  >
                    {formatRupiah(amt)}
                  </button>
                ))}
              </div>

              {/* Change display */}
              {cashValue > 0 && (
                <div className={`p-3 rounded-xl text-center ${change >= 0 ? "bg-emerald-50" : "bg-red-50"}`}>
                  <p className="text-sm text-slate-500">Kembalian</p>
                  <p className={`text-xl font-bold ${change >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                    {change >= 0 ? formatRupiah(change) : `Kurang ${formatRupiah(Math.abs(change))}`}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* QRIS / E-Wallet placeholder */}
          {method !== "cash" && (
            <div className="flex flex-col items-center py-6 animate-slide-up">
              <div className="w-40 h-40 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                <span className="text-6xl">{method === "qris" ? "📱" : "💳"}</span>
              </div>
              <p className="text-sm text-slate-500">
                {method === "qris" ? "Scan QRIS untuk membayar" : "Pilih e-wallet untuk melanjutkan"}
              </p>
            </div>
          )}
        </div>

        {/* Confirm button */}
        <div className="px-6 py-4 border-t border-slate-100">
          <button
            id="confirm-payment-btn"
            onClick={handleConfirm}
            disabled={method === "cash" && cashValue < total}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 min-h-touch ${
              method === "cash" && cashValue < total
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-500 to-emerald-400 text-white hover:from-emerald-400 hover:to-emerald-300 shadow-md hover:shadow-lg"
            }`}
          >
            ✓ Konfirmasi Pembayaran
          </button>
        </div>
      </div>
    </div>
  );
}
