import React, { useState } from "react";
import { formatRupiah, employees } from "../data/mock";

export function HumanResources() {
  const [employeesList, setEmployeesList] = useState<any[]>([]);
  const [attendanceData, setAttendanceData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", position: "kasir", salary: 2800000, email: "", password: "", pin: "" });

  const fetchHRData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/hr/employees");
      const data = await res.json();
      setEmployeesList(data.employees || []);
    } catch (err) {
      console.error("Fetch HR error:", err);
      // Fallback
      setEmployeesList(employees);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchHRData();
  }, []);

  const handleSaveEmployee = async () => {
    try {
      const res = await fetch("/api/hr/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        const data = await res.json();
        setEmployeesList(prev => [...prev, data.employee]);
        setIsModalOpen(false);
        setFormData({ name: "", position: "kasir", salary: 2800000, email: "", password: "", pin: "" });
      }
    } catch (err) {
      console.error("Save employee error:", err);
      // Mock for demo
      const mockSaved = { id: `emp-${Date.now()}`, ...formData, status: "present", joinDate: "18 Mar 2026", clockIn: "-" };
      setEmployeesList(prev => [...prev, mockSaved]);
      setIsModalOpen(false);
    }
  };

  const totalPayroll = employeesList.reduce((s, e) => s + (Number(e.salary) || 0), 0);
  const presentCount = employeesList.filter((e) => e.status === "present").length;
  const lateCount = employeesList.filter((e) => e.status === "late").length;
  const leaveCount = employeesList.filter((e) => e.status === "leave").length;

  const statusColors: Record<string, string> = {
    present: "bg-emerald-100 text-emerald-700",
    late: "bg-amber-100 text-amber-700",
    leave: "bg-slate-100 text-slate-600",
    absent: "bg-red-100 text-red-700",
  };

  const statusLabels: Record<string, string> = {
    present: "✓ Hadir",
    late: "⏰ Terlambat",
    leave: "📋 Izin",
    absent: "✗ Absen",
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-h2 text-navy-900">SDM & Karyawan</h1>
          <p className="text-slate-500 mt-1">Kelola karyawan, kehadiran, dan penggajian</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 text-white font-medium hover:bg-navy-800 transition-all shadow-navy min-h-[44px]"
        >
          <span>+</span> Tambah Karyawan
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">👥</span>
            <span className="text-sm font-medium text-slate-500">Total Karyawan</span>
          </div>
          <p className="text-2xl font-bold text-navy-900">{employeesList.length}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">✅</span>
            <span className="text-sm font-medium text-slate-500">Hadir Hari Ini</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600">{presentCount}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">⏰</span>
            <span className="text-sm font-medium text-slate-500">Terlambat</span>
          </div>
          <p className="text-2xl font-bold text-amber-600">{lateCount}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">💰</span>
            <span className="text-sm font-medium text-slate-500">Total Gaji/Bulan</span>
          </div>
          <p className="text-2xl font-bold text-navy-900">{formatRupiah(totalPayroll)}</p>
        </div>
      </div>

      {/* Attendance Today */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-h4 text-navy-900">Kehadiran Hari Ini</h3>
            <p className="text-sm text-slate-400">Senin, 17 Maret 2026</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Hadir ({presentCount})</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-500"></span> Terlambat ({lateCount})</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-slate-400"></span> Izin ({leaveCount})</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {loading ? (
             <div className="col-span-full py-10 text-center text-slate-400 font-medium">Loading karyawan...</div>
          ) : employeesList.map((emp) => (
            <div key={emp.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy-900 to-navy-700 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                {(emp.name || "?").charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-navy-900 truncate">{emp.name}</p>
                <p className="text-sm text-slate-500">{emp.position}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${statusColors[emp.status || 'present']}`}>
                  {statusLabels[emp.status || 'present']}
                </span>
                {emp.clockIn && emp.clockIn !== "-" && (
                  <span className="text-xs text-slate-400">{emp.clockIn}</span>
                )}
              </div>
            </div>
          ))}
          {!loading && employeesList.length === 0 && (
             <div className="col-span-full py-10 text-center text-slate-400 italic">Belum ada data karyawan.</div>
          )}
        </div>
      </div>

      {/* Payroll Summary */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-h4 text-navy-900">Penggajian - Maret 2026</h3>
          </div>
          <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-navy-900 to-navy-800 text-white text-sm font-semibold shadow-navy">
            Total: {formatRupiah(totalPayroll)}
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {["Karyawan", "Posisi", "Tanggal Masuk", "Gaji Pokok", "Status"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
               <tr><td colSpan={5} className="py-10 text-center text-slate-400">Memuat data gaji...</td></tr>
            ) : employeesList.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center text-navy-700 font-bold text-sm">
                      {(emp.name || "?").charAt(0)}
                    </div>
                    <span className="font-semibold text-navy-900">{emp.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">{emp.position}</td>
                <td className="px-5 py-3.5 text-sm text-slate-500">{emp.joinDate || "-"}</td>
                <td className="px-5 py-3.5 font-bold text-navy-900">{formatRupiah(emp.salary)}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                    Aktif
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden animate-slide-up">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-h4 text-navy-900">Tambah Karyawan Baru</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-navy-900">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-1.5">Nama Lengkap</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 focus:ring-1 focus:ring-navy-500 outline-none transition-all placeholder:text-slate-400" 
                  placeholder="Misal: Ahmad Rizky" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-1.5">Posisi/Role</label>
                  <select 
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 focus:ring-1 focus:ring-navy-500 outline-none bg-white font-medium"
                  >
                    <option value="kasir">Kasir</option>
                    <option value="koki">Koki</option>
                    <option value="manager">Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-1.5">Gaji Pokok (Rp)</label>
                  <input 
                    type="number" 
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none font-bold" 
                    placeholder="2800000" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-1.5">Email Karyawan (Untuk Login)</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none placeholder:text-slate-400" 
                  placeholder="nama@warungbujo.com" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-1.5">Password</label>
                  <input 
                    type="password" 
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none" 
                    placeholder="••••••••" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-1.5">PIN POS (4 Digit)</label>
                  <input 
                    type="text" 
                    maxLength={4}
                    value={formData.pin}
                    onChange={(e) => setFormData({ ...formData, pin: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-500 outline-none text-center font-bold tracking-[0.5em]" 
                    placeholder="1234" 
                  />
                </div>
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
                onClick={handleSaveEmployee}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 font-medium text-white hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
