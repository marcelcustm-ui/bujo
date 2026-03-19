import { Router } from "express";
import { requireRole } from "../middleware/auth.js";

export const financeRouter = Router();

export const mockTransactions = [
  { id: "t-1", type: "income", category: "Penjualan", amount: 1250000, description: "Penjualan Harian 15 Mar", date: "2026-03-15" },
  { id: "t-2", type: "income", category: "Penjualan", amount: 1450000, description: "Penjualan Harian 16 Mar", date: "2026-03-16" },
  { id: "t-3", type: "expense", category: "Bahan Baku", amount: 850000, description: "Belanja ayam & lele dari Supplier A", date: "2026-03-15" },
  { id: "t-4", type: "expense", category: "Gaji Karyawan", amount: 2500000, description: "Gaji Kasir - Siti", date: "2026-03-01" },
  { id: "t-5", type: "expense", category: "Utilitas", amount: 350000, description: "Tagihan Listrik Maret", date: "2026-03-10" },
  { id: "t-6", type: "expense", category: "Bahan Baku", amount: 420000, description: "Belanja sayur & sambal", date: "2026-03-16" },
  { id: "t-7", type: "income", category: "Penjualan", amount: 980000, description: "Penjualan Harian 14 Mar", date: "2026-03-14" },
];

export const mockAuditLogs: any[] = [];

// GET /api/finance/transactions
financeRouter.get("/transactions", requireRole("owner", "manager"), (_req, res) => {
  res.json({ transactions: mockTransactions, total: mockTransactions.length });
});

// GET /api/finance/profit-loss — Laba/Rugi Summary (SAK compliant)
financeRouter.get("/profit-loss", requireRole("owner", "manager"), (_req, res) => {
  const income = mockTransactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = mockTransactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  res.json({
    period: "Maret 2026",
    pendapatan: {
      penjualan: income,
      totalPendapatan: income,
    },
    beban: {
      bahanBaku: mockTransactions.filter((t) => t.category === "Bahan Baku").reduce((s, t) => s + t.amount, 0),
      gajiKaryawan: mockTransactions.filter((t) => t.category === "Gaji Karyawan").reduce((s, t) => s + t.amount, 0),
      utilitas: mockTransactions.filter((t) => t.category === "Utilitas").reduce((s, t) => s + t.amount, 0),
      totalBeban: expenses,
    },
    labaBersih: income - expenses,
  });
});

// GET /api/finance/balance-sheet — Neraca
financeRouter.get("/balance-sheet", requireRole("owner", "manager"), (_req, res) => {
  res.json({
    period: "Maret 2026",
    aset: {
      kas: 5200000,
      persediaan: 3800000,
      peralatan: 15000000,
      totalAset: 24000000,
    },
    kewajiban: {
      hutangUsaha: 1200000,
      hutangGaji: 2500000,
      totalKewajiban: 3700000,
    },
    ekuitas: {
      modalPemilik: 18000000,
      labaDitahan: 2300000,
      totalEkuitas: 20300000,
    },
  });
});

// GET /api/finance/perubahan-modal
financeRouter.get("/perubahan-modal", requireRole("owner", "manager"), (_req, res) => {
  const modalAwal = 18000000;
  
  const income = mockTransactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expenses = mockTransactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const labaBersih = income - expenses;
  
  const prive = 1000000; // Simulated withdrawal

  const modalAkhir = modalAwal + labaBersih - prive;

  res.json({
    period: "Maret 2026",
    modalAwal,
    labaBersih,
    prive,
    penambahanModal: labaBersih - prive,
    modalAkhir
  });
});

// POST /api/finance/transactions
financeRouter.post("/transactions", requireRole("owner", "manager"), (req, res) => {
  const newTransaction = {
    id: `t-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  mockTransactions.push(newTransaction);
  res.status(201).json(newTransaction);
});
// PUT /api/finance/transactions/:id — Update Transaction with Audit Log
financeRouter.put("/transactions/:id", requireRole("owner", "manager"), (req, res) => {
  const { id } = req.params;
  const index = mockTransactions.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Transaction not found" });

  const oldData = { ...mockTransactions[index] };
  const newData = { ...oldData, ...req.body, updatedAt: new Date().toISOString() };
  
  mockTransactions[index] = newData;

  // Simple Audit Log
  mockAuditLogs.unshift({
    id: `audit-${Date.now()}`,
    transactionId: id,
    action: "update",
    oldData,
    newData,
    timestamp: new Date().toISOString()
  });

  res.json({ message: "Transaction updated", transaction: newData });
});

// GET /api/finance/audit-logs
financeRouter.get("/audit-logs", requireRole("owner"), (_req, res) => {
  res.json({ logs: mockAuditLogs });
});
