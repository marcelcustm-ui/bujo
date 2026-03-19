import React from "react";
import { formatRupiah, transactions } from "../data/mock";

export function Finance() {
  const [transactionList, setTransactionList] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [editingTransaction, setEditingTransaction] = React.useState<any | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);

  const fetchFinanceData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/finance/transactions");
      const data = await res.json();
      setTransactionList(data.transactions || []);
    } catch (err) {
      console.error("Fetch finance error:", err);
      setTransactionList(transactions);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchFinanceData();
  }, []);

  const handleUpdate = async () => {
    if (!editingTransaction) return;
    try {
      const res = await fetch(`/api/finance/transactions/${editingTransaction.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingTransaction)
      });
      if (res.ok) {
        setTransactionList(prev => prev.map(t => t.id === editingTransaction.id ? editingTransaction : t));
        setIsEditModalOpen(false);
        setEditingTransaction(null);
      }
    } catch (err) {
      console.error("Update error:", err);
      // Mock for demo
      setTransactionList(prev => prev.map(t => t.id === editingTransaction.id ? editingTransaction : t));
      setIsEditModalOpen(false);
    }
  };

  const income = transactionList.filter((t) => t.type === "income").reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const expenses = transactionList.filter((t) => t.type === "expense").reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const profit = income - expenses;

  const expenseByCategory = transactionList
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + (Number(t.amount) || 0);
      return acc;
    }, {} as Record<string, number>);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-h2 text-navy-900">Keuangan</h1>
        <p className="text-slate-500 mt-1">Laporan keuangan berdasarkan SAK Indonesia</p>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-xl">📈</div>
            <span className="text-sm font-medium text-slate-500">Total Pendapatan</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600">{formatRupiah(income)}</p>
          <p className="text-xs text-slate-400 mt-1">Maret 2026</p>
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-xl">📉</div>
            <span className="text-sm font-medium text-slate-500">Total Pengeluaran</span>
          </div>
          <p className="text-2xl font-bold text-red-500">{formatRupiah(expenses)}</p>
          <p className="text-xs text-slate-400 mt-1">Maret 2026</p>
        </div>
        <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl shadow-navy p-5 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">💎</div>
            <span className="text-sm font-medium opacity-70">Laba Bersih</span>
          </div>
          <p className="text-2xl font-bold text-amber-400">{formatRupiah(profit)}</p>
          <p className="text-xs opacity-50 mt-1">Maret 2026</p>
        </div>
      </div>

      {/* P&L, Balance Sheet, and Equity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Laba Rugi */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="text-h4 text-navy-900 mb-4">📄 Laporan Laba Rugi</h3>
          <div className="space-y-3">
            <div className="pb-3 border-b border-slate-100">
              <div className="flex justify-between text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-2">
                <span>Pendapatan</span>
                <span></span>
              </div>
              <div className="flex justify-between text-body text-navy-900 pl-4">
                <span>Total Penjualan</span>
                <span className="font-semibold">{formatRupiah(income)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-navy-900 mt-2 pt-2 border-t border-slate-50">
                <span>Total Pendapatan</span>
                <span className="text-emerald-600">{formatRupiah(income)}</span>
              </div>
            </div>

            <div className="pb-3 border-b border-slate-100">
              <div className="flex justify-between text-sm font-semibold text-red-600 uppercase tracking-wider mb-2">
                <span>Beban Usaha</span>
                <span></span>
              </div>
              {Object.entries(expenseByCategory).map(([cat, amt]) => (
                <div key={cat} className="flex justify-between text-body text-navy-900 pl-4 mb-1">
                  <span>{cat}</span>
                  <span>{formatRupiah(amt as number)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-bold text-navy-900 mt-2 pt-2 border-t border-slate-50">
                <span>Total Beban</span>
                <span className="text-red-500">{formatRupiah(expenses)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-navy-900 bg-amber-50 -mx-5 px-5 py-3 rounded-b-xl">
              <span>LABA BERSIH</span>
              <span className={profit >= 0 ? "text-emerald-600" : "text-red-600"}>{formatRupiah(profit)}</span>
            </div>
          </div>
        </div>

        {/* Neraca */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="text-h4 text-navy-900 mb-4">📋 Neraca (Balance Sheet)</h3>
          <div className="space-y-4">
            <div>
              <div className="text-sm font-semibold text-blue-700 uppercase tracking-wider mb-2">Aset</div>
              {[
                { label: "Kas & Setara Kas", value: 5200000 },
                { label: "Persediaan Bahan Baku", value: 3800000 },
                { label: "Peralatan Dapur", value: 15000000 },
              ].map((row) => (
                <div key={row.label} className="flex justify-between text-body text-navy-900 pl-4 mb-1">
                  <span>{row.label}</span>
                  <span>{formatRupiah(row.value)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-bold text-navy-900 mt-2 pt-2 border-t border-slate-100 pl-4">
                <span>Total Aset</span>
                <span>{formatRupiah(24000000)}</span>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-red-600 uppercase tracking-wider mb-2">Kewajiban</div>
              {[
                { label: "Hutang Usaha", value: 1200000 },
                { label: "Hutang Gaji", value: 2500000 },
              ].map((row) => (
                <div key={row.label} className="flex justify-between text-body text-navy-900 pl-4 mb-1">
                  <span>{row.label}</span>
                  <span>{formatRupiah(row.value)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-bold text-navy-900 mt-2 pt-2 border-t border-slate-100 pl-4">
                <span>Total Kewajiban</span>
                <span>{formatRupiah(3700000)}</span>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-emerald-700 uppercase tracking-wider mb-2">Ekuitas</div>
              {[
                { label: "Modal Pemilik", value: 18000000 },
                { label: "Laba Ditahan", value: 2300000 },
              ].map((row) => (
                <div key={row.label} className="flex justify-between text-body text-navy-900 pl-4 mb-1">
                  <span>{row.label}</span>
                  <span>{formatRupiah(row.value)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-bold text-navy-900 mt-2 pt-2 border-t border-slate-100 pl-4">
                <span>Total Ekuitas</span>
                <span>{formatRupiah(20300000)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-navy-900 bg-slate-50 -mx-5 px-5 py-3 rounded-b-xl">
              <span>KEWAJIBAN + EKUITAS</span>
              <span>{formatRupiah(24000000)}</span>
            </div>
          </div>
        </div>

        {/* Perubahan Modal */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="text-h4 text-navy-900 mb-4">📈 Perubahan Modal</h3>
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <div className="flex justify-between text-sm font-semibold text-blue-700 uppercase tracking-wider mb-2">
                <span>Ekuitas Awal & Penyesuaian</span>
              </div>
              <div className="flex justify-between text-body text-navy-900 pl-4 mb-1">
                <span>Modal Awal (1 Mar 26)</span>
                <span>{formatRupiah(18000000)}</span>
              </div>
              <div className="flex justify-between text-body text-emerald-600 pl-4 mb-1 font-medium">
                <span>Laba Bersih (+/-)</span>
                <span>{formatRupiah(profit)}</span>
              </div>
              <div className="flex justify-between text-body text-red-500 pl-4 mb-1 font-medium">
                <span>Prive (Penarikan)</span>
                <span>{formatRupiah(1000000)}</span> {/* Mock Prive */}
              </div>
              <div className="flex justify-between text-sm font-bold text-navy-900 mt-2 pt-2 border-t border-slate-100 pl-4">
                <span>Penambahan Ekuitas</span>
                <span className="text-emerald-600">{formatRupiah(profit - 1000000)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-navy-900 bg-emerald-50 text-emerald-800 -mx-5 px-5 py-3 rounded-b-xl mt-auto">
              <span>MODAL AKHIR</span>
              <span>{formatRupiah(18000000 + profit - 1000000)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-navy-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-h4">Jurnal Transaksi (Real-time)</h3>
            <p className="text-xs text-navy-200 mt-1">Otomatis tersinkronisasi dengan POS dan Stok Keluar/Masuk</p>
          </div>
          <button className="px-4 py-2 rounded-lg bg-white/10 text-white font-medium text-sm hover:bg-white/20 transition-colors">
            Cetak Jurnal
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {["Tanggal", "Kategori", "Deskripsi", "Tipe", "Jumlah", "Aksi"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
               <tr><td colSpan={6} className="py-10 text-center text-slate-400">Loading transaksi...</td></tr>
            ) : transactionList.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5 text-sm text-slate-600">{t.date}</td>
                <td className="px-5 py-3.5 text-sm font-medium text-navy-900">{t.category}</td>
                <td className="px-5 py-3.5 text-sm text-slate-600">{t.description}</td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${
                    t.type === "income" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                  }`}>
                    {t.type === "income" ? "Pemasukan" : "Pengeluaran"}
                  </span>
                </td>
                <td className={`px-5 py-3.5 font-bold text-sm ${t.type === "income" ? "text-emerald-600" : "text-red-500"}`}>
                  {t.type === "income" ? "+" : "-"}{formatRupiah(t.amount)}
                </td>
                <td className="px-5 py-3.5">
                   <button 
                    onClick={() => { setEditingTransaction(t); setIsEditModalOpen(true); }}
                    className="p-2 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-navy-900 transition-colors"
                    title="Edit Transaksi"
                   >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Edit Transaction Modal */}
      {isEditModalOpen && editingTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-slide-up">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-h4 text-navy-900">Koreksi Transaksi (Audit)</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-navy-900">✕</button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700">
                ⚠️ Setiap perubahan data keuangan akan dicatat dalam audit log sistem.
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-1.5">Deskripsi</label>
                <input 
                  type="text" 
                  value={editingTransaction.description}
                  onChange={(e) => setEditingTransaction({ ...editingTransaction, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-1.5">Jumlah (Rp)</label>
                  <input 
                    type="number" 
                    value={editingTransaction.amount}
                    onChange={(e) => setEditingTransaction({ ...editingTransaction, amount: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none font-bold" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-1.5">Kategori</label>
                  <select 
                    value={editingTransaction.category}
                    onChange={(e) => setEditingTransaction({ ...editingTransaction, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none bg-white font-medium"
                  >
                    <option value="Penjualan">Penjualan</option>
                    <option value="Bahan Baku">Bahan Baku</option>
                    <option value="Gaji">Gaji</option>
                    <option value="Utilitas">Utilitas</option>
                    <option value="Sewa">Sewa</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-1.5">Tanggal</label>
                <input 
                  type="date" 
                  value={editingTransaction.date}
                  onChange={(e) => setEditingTransaction({ ...editingTransaction, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none" 
                />
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-200 transition-colors"
              >
                Batal
              </button>
              <button 
                onClick={handleUpdate}
                className="px-5 py-2.5 rounded-xl bg-navy-900 font-medium text-white hover:bg-navy-800 transition-all shadow-navy"
              >
                Simpan & Catat Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
