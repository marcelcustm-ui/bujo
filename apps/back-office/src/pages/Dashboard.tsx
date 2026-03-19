import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";
import { formatRupiah, salesData, topProducts, categoryData } from "../data/mock";

export function Dashboard() {
  const totalRevenue = salesData.reduce((s, d) => s + d.revenue, 0);
  const totalOrders = salesData.reduce((s, d) => s + d.orders, 0);
  const avgOrderValue = Math.round(totalRevenue / totalOrders);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-h2 text-navy-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Ringkasan bisnis Warung Bujo minggu ini</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { title: "Pendapatan Minggu Ini", value: formatRupiah(totalRevenue), icon: "💰", trend: { value: 12, isPositive: true }, color: "from-emerald-500 to-emerald-400" },
          { title: "Total Pesanan", value: totalOrders.toString(), icon: "📋", trend: { value: 8, isPositive: true }, color: "from-blue-500 to-blue-400" },
          { title: "Rata-rata Pesanan", value: formatRupiah(avgOrderValue), icon: "📊", trend: { value: 3, isPositive: true }, color: "from-purple-500 to-purple-400" },
          { title: "Menu Terpopuler", value: "Ayam Penyet", icon: "🏆", trend: { value: 15, isPositive: true }, color: "from-amber-500 to-amber-400" },
        ].map((stat) => (
          <div key={stat.title} className="bg-white rounded-2xl shadow-card border border-slate-100 p-5 hover:shadow-card-hover transition-all duration-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                <p className="text-2xl font-bold text-navy-900 mt-1">{stat.value}</p>
                <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${stat.trend.isPositive ? "text-emerald-600" : "text-red-500"}`}>
                  <span>{stat.trend.isPositive ? "↑" : "↓"}</span>
                  <span>{stat.trend.value}%</span>
                  <span className="text-slate-400 font-normal">vs minggu lalu</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl shadow-md`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-h4 text-navy-900">Pendapatan Harian</h3>
              <p className="text-sm text-slate-400">7 hari terakhir</p>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-sm font-semibold">
              +12% ↑
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0F172A" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0F172A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="date" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000000}jt`} />
              <Tooltip
                contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
                formatter={(value: number) => [formatRupiah(value), "Pendapatan"]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#0F172A" strokeWidth={2.5} fill="url(#revenueGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <h3 className="text-h4 text-navy-900 mb-1">Jenis Makanan</h3>
          <p className="text-sm text-slate-400 mb-4">Distribusi produk terjual minggu ini</p>
          <div className="space-y-3">
            {categoryData.map((item) => {
              const maxCount = Math.max(...categoryData.map((d) => d.count));
              const pct = Math.round((item.count / maxCount) * 100);
              return (
                <div key={item.level} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-navy-900">{item.level}</span>
                    <span className="text-slate-500">{item.count} porsi</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-h4 text-navy-900">Menu Terlaris</h3>
            <p className="text-sm text-slate-400">Berdasarkan jumlah terjual minggu ini</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={topProducts} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fill: "#0F172A", fontSize: 13, fontWeight: 500 }} axisLine={false} tickLine={false} width={120} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0" }}
              formatter={(value: number) => [value + " porsi", "Terjual"]}
            />
            <Bar dataKey="sold" fill="#F59E0B" radius={[0, 6, 6, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
