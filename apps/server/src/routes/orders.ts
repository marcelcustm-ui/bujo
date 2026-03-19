import { Router } from "express";
import { requireRole } from "../middleware/auth.js";
import { mockProducts } from "./products.js";
import { mockInventory, mockInventoryLogs } from "./inventory.js";
import { mockTransactions } from "./finance.js";

export const ordersRouter = Router();

let orderCounter = 100;
const mockOrders: any[] = [];

// POST /api/orders — Create new order
ordersRouter.post("/", (req, res) => {
  orderCounter++;
  const order = {
    id: `ord-${orderCounter}`,
    orderNumber: `BJ-${String(orderCounter).padStart(4, "0")}`,
    type: req.body.type || "dine_in",
    tableId: req.body.tableId,
    status: "pending",
    items: req.body.items || [],
    subtotal: req.body.subtotal || 0,
    discountAmount: req.body.discountAmount || 0,
    taxAmount: req.body.taxAmount || 0,
    totalAmount: req.body.totalAmount || 0,
    paymentMethod: req.body.paymentMethod,
    cashierId: "dev-user-001",
    notes: req.body.notes,
    createdAt: new Date().toISOString(),
  };

  // Phase 2: Automatic Inventory Deduction via Recipes
  order.items.forEach((item: any) => {
    const product = mockProducts.find(p => p.id === item.productId);
    if (product && product.recipes) {
      product.recipes.forEach((recipe: any) => {
        const inventoryItem = mockInventory.find(inv => inv.id === recipe.inventoryId);
        if (inventoryItem) {
          const qtyToDeduct = recipe.qty * item.quantity;
          inventoryItem.stock -= qtyToDeduct;
          inventoryItem.status = inventoryItem.stock <= inventoryItem.minStock ? "low" : "ok";
          
          mockInventoryLogs.unshift({
            id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            inventoryId: inventoryItem.id,
            inventoryName: inventoryItem.name,
            type: "auto_deduct",
            amount: qtyToDeduct,
            description: `Auto deduct for order ${order.orderNumber} (${product.name} x${item.quantity})`,
            orderId: order.id,
            createdAt: new Date().toISOString()
          });
        }
      });
    }
  });

  // Phase 2: Automatic Financial Tracking (Income)
  mockTransactions.push({
    id: `t-${Date.now()}`,
    type: "income",
    category: "Penjualan",
    amount: order.totalAmount,
    description: `Penjualan POS Order ${order.orderNumber}`,
    date: new Date().toISOString().split("T")[0]
  });

  mockOrders.push(order);
  res.status(201).json(order);
});

// GET /api/orders — List orders
ordersRouter.get("/", (_req, res) => {
  res.json({ orders: mockOrders, total: mockOrders.length });
});

// GET /api/orders/:id
ordersRouter.get("/:id", (req, res) => {
  const order = mockOrders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

// PATCH /api/orders/:id/status — Update order status
ordersRouter.patch("/:id/status", (req, res) => {
  const order = mockOrders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  order.status = req.body.status;
  res.json(order);
});

// GET /api/orders/daily-summary
ordersRouter.get("/reports/daily", requireRole("owner", "manager"), (_req, res) => {
  const totalRevenue = mockOrders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.totalAmount), 0);

  res.json({
    date: new Date().toISOString().split("T")[0],
    totalOrders: mockOrders.length,
    totalRevenue,
    avgOrderValue: mockOrders.length > 0 ? totalRevenue / mockOrders.length : 0,
  });
});
