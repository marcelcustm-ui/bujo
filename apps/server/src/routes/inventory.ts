import { Router } from "express";
import { requireRole } from "../middleware/auth.js";
import { mockTransactions } from "./finance.js";

export const inventoryRouter = Router();

export const mockInventory = [
  { id: "inv-1", name: "Ayam Potong", stock: 45, minStock: 20, unit: "ekor", status: "ok", purchasePrice: 45000 },
  { id: "inv-2", name: "Lele Segar", stock: 30, minStock: 15, unit: "kg", status: "ok", purchasePrice: 22000 },
  { id: "inv-3", name: "Bebek Potong", stock: 8, minStock: 10, unit: "ekor", status: "low", purchasePrice: 65000 },
  { id: "inv-4", name: "Cabai Rawit", stock: 5, minStock: 10, unit: "kg", status: "low", purchasePrice: 40000 },
  { id: "inv-5", name: "Beras Premium", stock: 100, minStock: 30, unit: "kg", status: "ok", purchasePrice: 14000 },
  { id: "inv-6", name: "Gula Pasir", stock: 20, minStock: 10, unit: "kg", status: "ok", purchasePrice: 16000 },
  { id: "inv-7", name: "Tempe", stock: 12, minStock: 15, unit: "pcs", status: "low", purchasePrice: 2000 },
  { id: "inv-8", name: "Kemangi", stock: 3, minStock: 5, unit: "ikat", status: "low", purchasePrice: 1000 },
];

export const mockInventoryLogs: any[] = [];

// GET /api/inventory
inventoryRouter.get("/", (_req, res) => {
  res.json({ inventory: mockInventory, total: mockInventory.length });
});

// GET /api/inventory/alerts — Low Stock Alerts
inventoryRouter.get("/alerts", (_req, res) => {
  const lowStock = mockInventory.filter((i) => i.status === "low");
  res.json({ alerts: lowStock, count: lowStock.length });
});

// POST /api/inventory/logs — Manual Stock In/Out Adjustment
inventoryRouter.post("/logs", requireRole("owner", "manager"), (req, res) => {
  const { inventoryId, type, amount, description } = req.body;
  const item = mockInventory.find((i) => i.id === inventoryId);
  
  if (!item) return res.status(404).json({ error: "Inventory item not found" });

  if (type === "in") {
    item.stock += Number(amount);
    // Phase 9: Link to Finance (Expense)
    const expenseAmount = Number(amount) * (item.purchasePrice || 0);
    mockTransactions.push({
      id: `t-exp-${Date.now()}`,
      type: "expense",
      category: "Bahan Baku",
      amount: expenseAmount,
      description: `Belanja ${item.name} x${amount} ${item.unit}`,
      date: new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString()
    });
  } else if (type === "out" || type === "return") {
    item.stock -= Number(amount);
  }

  // Auto deduct doesn't hit this endpoint, but is handled via /orders

  item.status = item.stock <= item.minStock ? "low" : "ok";

  const log = {
    id: `log-${Date.now()}`,
    inventoryId,
    inventoryName: item.name,
    type,
    amount: Number(amount),
    description,
    createdAt: new Date().toISOString()
  };
  mockInventoryLogs.unshift(log);

  res.status(201).json({ item, log });
});

// GET /api/inventory/logs
inventoryRouter.get("/logs", (_req, res) => {
  res.json({ logs: mockInventoryLogs });
});

// PATCH /api/inventory/:id — Restock old logic
inventoryRouter.patch("/:id", requireRole("owner", "manager"), (req, res) => {
  const item = mockInventory.find((i) => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  if (req.body.stock !== undefined) {
    item.stock = req.body.stock;
    item.status = item.stock <= item.minStock ? "low" : "ok";
  }
  res.json(item);
});
