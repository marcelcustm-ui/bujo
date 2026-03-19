export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const salesData = [
  { date: "11 Mar", revenue: 980000, orders: 42 },
  { date: "12 Mar", revenue: 1120000, orders: 48 },
  { date: "13 Mar", revenue: 890000, orders: 38 },
  { date: "14 Mar", revenue: 1350000, orders: 55 },
  { date: "15 Mar", revenue: 1250000, orders: 52 },
  { date: "16 Mar", revenue: 1450000, orders: 60 },
  { date: "17 Mar", revenue: 1680000, orders: 68 },
];

export const topProducts = [
  { name: "Ayam Penyet", sold: 156, revenue: 2184000, spicyLevel: 3 },
  { name: "Lele Goreng", sold: 132, revenue: 1320000, spicyLevel: 0 },
  { name: "Ayam Goreng", sold: 128, revenue: 1536000, spicyLevel: 0 },
  { name: "Bebek Goreng", sold: 89, revenue: 1602000, spicyLevel: 0 },
  { name: "Es Teh Manis", sold: 210, revenue: 1050000, spicyLevel: 0 },
];

export const categoryData = [
  { level: "Lauk Utama", count: 340, color: "#1e293b" }, // Navy-800
  { level: "Sambal", count: 280, color: "#ef4444" },    // Red-500
  { level: "Lalapan", count: 200, color: "#22c55e" },   // Green-500
  { level: "Minuman", count: 186, color: "#3b82f6" },   // Blue-500
  { level: "Tambahan", count: 154, color: "#f59e0b" },  // Amber-500
];

export const inventoryItems = [
  { id: "inv-1", name: "Ayam Potong", stock: 45, minStock: 20, unit: "ekor", supplier: "CV Ayam Segar", status: "ok" as const, purchasePrice: 45000 },
  { id: "inv-2", name: "Lele Segar", stock: 30, minStock: 15, unit: "kg", supplier: "Pak Jono Farm", status: "ok" as const, purchasePrice: 22000 },
  { id: "inv-3", name: "Bebek Potong", stock: 8, minStock: 10, unit: "ekor", supplier: "CV Ayam Segar", status: "low" as const, purchasePrice: 65000 },
  { id: "inv-4", name: "Cabai Rawit", stock: 3, minStock: 5, unit: "kg", supplier: "Pasar Besar Malang", status: "low" as const, purchasePrice: 40000 },
  { id: "inv-5", name: "Beras Premium", stock: 100, minStock: 30, unit: "kg", supplier: "UD Beras Makmur", status: "ok" as const, purchasePrice: 14000 },
  { id: "inv-6", name: "Minyak Goreng", stock: 25, minStock: 10, unit: "liter", supplier: "Toko Sembako Jaya", status: "ok" as const, purchasePrice: 16000 },
  { id: "inv-7", name: "Tempe", stock: 12, minStock: 15, unit: "pcs", supplier: "Bu Sari Tempe", status: "low" as const, purchasePrice: 2000 },
  { id: "inv-8", name: "Tahu", stock: 18, minStock: 15, unit: "pcs", supplier: "Bu Sari Tempe", status: "ok" as const, purchasePrice: 1500 },
  { id: "inv-9", name: "Kemangi", stock: 2, minStock: 5, unit: "ikat", supplier: "Pasar Besar Malang", status: "low" as const, purchasePrice: 1000 },
  { id: "inv-10", name: "Timun", stock: 15, minStock: 8, unit: "kg", supplier: "Pasar Besar Malang", status: "ok" as const, purchasePrice: 8000 },
];

export const mockLogs = [
  { id: "log-1", createdAt: "2026-03-17T08:00:00Z", inventoryName: "Ayam Potong", type: "in", amount: 20, description: "Belanja Pasar Besar" },
  { id: "log-2", createdAt: "2026-03-17T12:30:00Z", inventoryName: "Cabai Rawit", type: "out", amount: 2, description: "Bahan rusak/busuk" },
  { id: "log-3", createdAt: "2026-03-17T14:15:00Z", inventoryName: "Lele Segar", type: "auto_deduct", amount: 5, description: "Auto deduct for order BJ-0105" },
];

export const transactions = [
  { id: "t-1", type: "income" as const, category: "Penjualan", amount: 1680000, description: "Penjualan Harian", date: "17 Mar 2026" },
  { id: "t-2", type: "income" as const, category: "Penjualan", amount: 1450000, description: "Penjualan Harian", date: "16 Mar 2026" },
  { id: "t-3", type: "expense" as const, category: "Bahan Baku", amount: 850000, description: "Belanja ayam & lele", date: "16 Mar 2026" },
  { id: "t-4", type: "expense" as const, category: "Gaji", amount: 2500000, description: "Gaji Kasir - Ahmad", date: "01 Mar 2026" },
  { id: "t-5", type: "expense" as const, category: "Utilitas", amount: 350000, description: "Tagihan Listrik", date: "10 Mar 2026" },
  { id: "t-6", type: "expense" as const, category: "Bahan Baku", amount: 420000, description: "Belanja sayur & sambal", date: "15 Mar 2026" },
  { id: "t-7", type: "expense" as const, category: "Sewa", amount: 3000000, description: "Sewa Tempat Maret", date: "01 Mar 2026" },
  { id: "t-8", type: "income" as const, category: "Penjualan", amount: 1250000, description: "Penjualan Harian", date: "15 Mar 2026" },
];

export const employees = [
  { id: "emp-1", name: "Ahmad Rizky", position: "Kasir", salary: 2800000, joinDate: "15 Jun 2024", status: "present" as const, clockIn: "07:55" },
  { id: "emp-2", name: "Siti Nurhaliza", position: "Kasir", salary: 2800000, joinDate: "01 Aug 2024", status: "late" as const, clockIn: "08:10" },
  { id: "emp-3", name: "Budi Santoso", position: "Koki Utama", salary: 3500000, joinDate: "10 Jan 2023", status: "present" as const, clockIn: "06:45" },
  { id: "emp-4", name: "Dewi Lestari", position: "Koki", salary: 3200000, joinDate: "20 Mar 2024", status: "leave" as const, clockIn: "-" },
  { id: "emp-5", name: "Eko Prasetyo", position: "Manager", salary: 4500000, joinDate: "01 Jun 2023", status: "present" as const, clockIn: "07:50" },
  { id: "emp-6", name: "Fitri Handayani", position: "Kasir", salary: 2800000, joinDate: "15 Nov 2024", status: "present" as const, clockIn: "07:58" },
];
