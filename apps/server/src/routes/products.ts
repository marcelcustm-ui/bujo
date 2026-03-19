import { Router } from "express";
import { requireRole } from "../middleware/auth.js";

export const productsRouter = Router();

// Mock data — in production, queries go to @warung-bujo/db
const mockCategories = [
  { id: "cat-1", name: "Lauk Utama", icon: "🍗", sortOrder: 1 },
  { id: "cat-2", name: "Sambal", icon: "🌶️", sortOrder: 2 },
  { id: "cat-3", name: "Lalapan", icon: "🥬", sortOrder: 3 },
  { id: "cat-4", name: "Minuman", icon: "🥤", sortOrder: 4 },
  { id: "cat-5", name: "Tambahan", icon: "🍚", sortOrder: 5 },
];

export const mockProducts = [
  { id: "p-1", name: "Ayam Goreng", categoryId: "cat-1", price: 12000, isAvailable: true, recipes: [{ inventoryId: "inv-1", qty: 1 }, { inventoryId: "inv-6", qty: 0.05 }] },
  { id: "p-2", name: "Ayam Penyet", categoryId: "cat-1", price: 14000, isAvailable: true, recipes: [{ inventoryId: "inv-1", qty: 1 }, { inventoryId: "inv-4", qty: 0.1 }] },
  { id: "p-3", name: "Lele Goreng", categoryId: "cat-1", price: 10000, isAvailable: true, recipes: [{ inventoryId: "inv-2", qty: 1 }, { inventoryId: "inv-6", qty: 0.05 }] },
  { id: "p-4", name: "Lele Penyet", categoryId: "cat-1", price: 12000, isAvailable: true, recipes: [{ inventoryId: "inv-2", qty: 1 }, { inventoryId: "inv-4", qty: 0.1 }] },
  { id: "p-5", name: "Bebek Goreng", categoryId: "cat-1", price: 18000, isAvailable: true, recipes: [{ inventoryId: "inv-3", qty: 1 }] },
  { id: "p-6", name: "Bebek Penyet", categoryId: "cat-1", price: 20000, isAvailable: true, recipes: [{ inventoryId: "inv-3", qty: 1 }, { inventoryId: "inv-4", qty: 0.15 }] },
  { id: "p-7", name: "Ikan Nila Goreng", categoryId: "cat-1", price: 15000, isAvailable: true, recipes: [] },
  { id: "p-8", name: "Tempe Penyet", categoryId: "cat-1", price: 8000, isAvailable: true, recipes: [{ inventoryId: "inv-7", qty: 2 }, { inventoryId: "inv-4", qty: 0.05 }] },
  { id: "p-9", name: "Tahu Penyet", categoryId: "cat-1", price: 8000, isAvailable: true, recipes: [{ inventoryId: "inv-4", qty: 0.05 }] },
  { id: "p-10", name: "Sambal Terasi", categoryId: "cat-2", price: 2000, isAvailable: true, recipes: [{ inventoryId: "inv-4", qty: 0.05 }] },
  { id: "p-11", name: "Sambal Bawang", categoryId: "cat-2", price: 2000, isAvailable: true, recipes: [{ inventoryId: "inv-4", qty: 0.05 }] },
  { id: "p-12", name: "Sambal Matah", categoryId: "cat-2", price: 3000, isAvailable: true, recipes: [{ inventoryId: "inv-4", qty: 0.05 }] },
  { id: "p-13", name: "Sambal Bajak", categoryId: "cat-2", price: 2000, isAvailable: true, recipes: [{ inventoryId: "inv-4", qty: 0.08 }] },
  { id: "p-14", name: "Lalapan Komplit", categoryId: "cat-3", price: 3000, isAvailable: true, recipes: [{ inventoryId: "inv-8", qty: 0.2 }] },
  { id: "p-15", name: "Timun Segar", categoryId: "cat-3", price: 2000, isAvailable: true, recipes: [] },
  { id: "p-16", name: "Kemangi", categoryId: "cat-3", price: 1000, isAvailable: true, recipes: [{ inventoryId: "inv-8", qty: 0.5 }] },
  { id: "p-17", name: "Es Teh Manis", categoryId: "cat-4", price: 5000, isAvailable: true, recipes: [{ inventoryId: "inv-6", qty: 0.05 }] },
  { id: "p-18", name: "Es Jeruk", categoryId: "cat-4", price: 6000, isAvailable: true, recipes: [{ inventoryId: "inv-6", qty: 0.05 }] },
  { id: "p-19", name: "Teh Hangat", categoryId: "cat-4", price: 3000, isAvailable: true, recipes: [{ inventoryId: "inv-6", qty: 0.02 }] },
  { id: "p-20", name: "Nasi Putih", categoryId: "cat-5", price: 4000, isAvailable: true, recipes: [{ inventoryId: "inv-5", qty: 0.2 }] },
  { id: "p-21", name: "Nasi Uduk", categoryId: "cat-5", price: 5000, isAvailable: true, recipes: [{ inventoryId: "inv-5", qty: 0.2 }] },
];

// GET /api/products
productsRouter.get("/", (_req, res) => {
  res.json({ products: mockProducts, total: mockProducts.length });
});

// GET /api/products/categories
productsRouter.get("/categories", (_req, res) => {
  res.json({ categories: mockCategories });
});

// GET /api/products/:id
productsRouter.get("/:id", (req, res) => {
  const product = mockProducts.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// POST /api/products (owner/manager only)
productsRouter.post("/", requireRole("owner", "manager"), (req, res) => {
  const newProduct = {
    id: `p-${Date.now()}`,
    name: req.body.name,
    categoryId: req.body.categoryId,
    price: req.body.price,
    isAvailable: true,
    recipes: req.body.recipes || [], 
  };
  mockProducts.push(newProduct as any);
  res.status(201).json({ message: "Product created", product: newProduct });
});

// PUT /api/products/:id (owner/manager only)
productsRouter.put("/:id", requireRole("owner", "manager"), (req, res) => {
  const idx = mockProducts.findIndex(p => p.id === req.params.id);
  if(idx === -1) return res.status(404).json({ error: "Product not found" });
  
  mockProducts[idx] = { ...mockProducts[idx], ...req.body };
  res.json({ message: "Product updated", product: mockProducts[idx] });
});

// DELETE /api/products/:id (owner only)
productsRouter.delete("/:id", requireRole("owner"), (req, res) => {
  res.json({ message: "Product deleted", id: req.params.id });
});
