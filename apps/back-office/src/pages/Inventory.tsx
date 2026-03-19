import React, { useState, useEffect } from "react";
import { inventoryItems, mockLogs } from "../data/mock";

export function Inventory() {
  const [items, setItems] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"stok" | "riwayat">("stok");
  const [filter, setFilter] = useState<"all" | "low">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [adjustType, setAdjustType] = useState<"in" | "out">("in");
  const [formData, setFormData] = useState({ inventoryId: "", amount: 0, description: "" });

  const fetchInventoryData = async () => {
    try {
      setLoading(true);
      const [invRes, logRes] = await Promise.all([
        fetch("/api/inventory"),
        fetch("/api/inventory/logs")
      ]);
      const invData = await invRes.json();
      const logData = await logRes.json();
      setItems(invData.inventory || []);
      setLogs(logData.logs || []);
    } catch (err) {
      console.error("Fetch inventory error:", err);
      // Fallback
      setItems(inventoryItems);
      setLogs(mockLogs);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchInventoryData();
  }, []);

  const lowStockCount = items.filter((i) => i.status === "low").length;
  const filtered = filter === "all" ? items : items.filter((i) => i.status === "low");

  const handleSaveAdjustment = async () => {
    try {
      const res = await fetch("/api/inventory/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: adjustType })
      });
      if (res.ok) {
        const data = await res.json();
        // Update items state with the updated item
        setItems(prev => prev.map(i => i.id === data.item.id ? data.item : i));
        // Add new log to the top
        setLogs(prev => [data.log, ...prev]);
        setIsModalOpen(false);
        setFormData({ inventoryId: "", amount: 0, description: "" });
      }
    } catch (err) {
      console.error("Adjustment error:", err);
      // Mock for demo
      const item = items.find(i => i.id === formData.inventoryId);
      if (item) {
        const newStock = adjustType === 'in' ? item.stock + formData.amount : item.stock - formData.amount;
        const updatedItem = { ...item, stock: newStock, status: newStock <= item.minStock ? 'low' : 'ok' };
        setItems(prev => prev.map(i => i.id === updatedItem.id ? updatedItem : i));
        setLogs(prev => [{ id: `log-${Date.now()}`, date: new Date().toLocaleString(), item: item.name, type: adjustType, amount: formData.amount, desc: formData.description }, ...prev]);
        setIsModalOpen(false);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h2 text-navy-900">Inventaris</h1>
          <p className="text-slate-500 mt-1">Kelola stok bahan baku dan supplier</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => { setAdjustType("out"); setIsModalOpen(true); }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-all min-h-[44px]"
          >
            <span className="text-red-500 font-bold">−</span> Keluar (Rusak/Retur)
          </button>
          <button 
            onClick={() => { setAdjustType("in"); setIsModalOpen(true); }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 text-white font-medium hover:bg-navy-800 transition-all shadow-navy min-h-[44px]"
          >
            <span className="text-emerald-400 font-bold">+</span> Input Belanja Baru
          </button>
        </div>
      </div>

      {/* Alert */}
      {lowStockCount > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl flex-shrink-0">⚠️</div>
          <div className="flex-1">
            <p className="font-semibold text-red-800">Peringatan Stok Rendah!</p>
            <p className="text-sm text-red-600">{lowStockCount} item di bawah minimum stok. Segera lakukan restok.</p>
          </div>
          <button
            onClick={() => setFilter("low")}
            className="px-4 py-2 rounded-lg bg-red-100 text-red-700 font-semibold text-sm hover:bg-red-200 transition-all min-h-[44px]"
          >
            Lihat Item
          </button>
        </div>
      )}

      {/* Main Tabs */}
      <div className="flex gap-6 border-b border-slate-200 mb-6">
        <button
          onClick={() => setActiveTab("stok")}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
            activeTab === "stok" ? "border-navy-900 text-navy-900" : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
        >
          Data Stok Saat Ini
        </button>
        <button
          onClick={() => setActiveTab("riwayat")}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${
            activeTab === "riwayat" ? "border-navy-900 text-navy-900" : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
        >
          Riwayat Pergerakan
        </button>
      </div>

      {activeTab === "stok" && (
        <>
          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all min-h-[44px] ${
                filter === "all" ? "bg-navy-900 text-white shadow-navy" : "bg-white text-slate-600 border border-slate-100 hover:bg-navy-50"
              }`}
            >
              Semua ({items.length})
            </button>
            <button
              onClick={() => setFilter("low")}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all min-h-[44px] ${
                filter === "low" ? "bg-red-500 text-white" : "bg-white text-slate-600 border border-slate-100 hover:bg-red-50"
              }`}
            >
              ⚠️ Stok Rendah ({lowStockCount})
            </button>
          </div>

          {/* Inventory Table */}
          <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {["Item", "Stok", "Min. Stok", "Satuan", "Supplier", "Status", "Aksi"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr><td colSpan={7} className="py-10 text-center text-slate-400">Loading inventory...</td></tr>
                ) : filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4 font-semibold text-navy-900">{item.name}</td>
                    <td className="px-5 py-4">
                      <span className={`font-bold ${item.status === "low" ? "text-red-600" : "text-navy-900"}`}>
                        {item.stock}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-500">{item.minStock}</td>
                    <td className="px-5 py-4 text-slate-500">{item.unit}</td>
                    <td className="px-5 py-4 text-slate-600 text-sm">{item.supplier || "Umum"}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.status === "low" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {item.status === "low" ? "⚠ Rendah" : "✓ Aman"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button 
                        onClick={() => { setAdjustType("in"); setFormData({ ...formData, inventoryId: item.id }); setIsModalOpen(true); }}
                        className="px-3 py-1.5 rounded-lg bg-navy-50 text-navy-700 text-sm font-medium hover:bg-navy-100 transition-all min-h-[36px]"
                      >
                        Restok
                      </button>
                    </td>
                  </tr>
                ))}
                {!loading && filtered.length === 0 && (
                   <tr><td colSpan={7} className="py-10 text-center text-slate-400 italic">Tidak ada item ditemukan.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === "riwayat" && (
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["Waktu", "Item", "Tipe", "Jumlah", "Keterangan"].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4 text-sm text-slate-500">{new Date(log.createdAt || log.date).toLocaleString()}</td>
                  <td className="px-5 py-4 font-semibold text-navy-900">{log.inventoryName || log.item}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider ${
                      log.type === 'in' ? 'bg-emerald-100 text-emerald-700' :
                      log.type === 'out' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {log.type === 'in' ? 'Masuk' : log.type === 'out' ? 'Keluar' : 'Auto Deduct'}
                    </span>
                  </td>
                  <td className={`px-5 py-4 font-bold ${
                    log.type === 'in' ? 'text-emerald-600' : 'text-red-500'
                  }`}>
                    {log.type === 'in' ? '+' : '-'}{log.amount}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">{log.description || log.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Manual Adjustment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-slide-up">
            <div className={`px-6 py-4 border-b ${adjustType === 'in' ? 'border-emerald-100 bg-emerald-50/50' : 'border-red-100 bg-red-50/50'} flex items-center justify-between`}>
              <h2 className={`text-h4 ${adjustType === 'in' ? 'text-emerald-800' : 'text-red-800'}`}>
                {adjustType === 'in' ? 'Input Barang Masuk' : 'Input Barang Keluar'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-navy-900">✕</button>
            </div>
            
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-1.5">Pilih Bahan Baku</label>
                <select 
                  className="w-full px-4 py-3 text-lg rounded-xl border border-slate-200 focus:border-navy-500 focus:ring-2 focus:ring-navy-500/20 outline-none bg-white font-medium text-navy-900 shadow-sm"
                  value={formData.inventoryId}
                  onChange={(e) => setFormData({ ...formData, inventoryId: e.target.value })}
                >
                  <option value="">Pilih...</option>
                  {items.map(inv => <option key={inv.id} value={inv.id}>{inv.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-1.5">Jumlah ({items.find(i => i.id === formData.inventoryId)?.unit || 'unit'})</label>
                <input 
                  type="number" 
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  className="w-full px-4 py-4 text-2xl font-bold rounded-xl border border-slate-200 focus:border-navy-500 focus:ring-2 focus:ring-navy-500/20 outline-none shadow-sm placeholder:text-slate-300" 
                  placeholder="0" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-1.5">Keterangan / Catatan</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none resize-none placeholder:text-slate-400" 
                  rows={3}
                  placeholder={adjustType === 'in' ? "Misal: Belanja dari Pasar Besar" : "Misal: Bahan busuk / dibuang"}
                ></textarea>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-200 transition-colors"
              >
                Batal
              </button>
              <button 
                onClick={handleSaveAdjustment}
                className={`px-5 py-2.5 rounded-xl font-medium text-white shadow-sm transition-colors ${
                  adjustType === 'in' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
