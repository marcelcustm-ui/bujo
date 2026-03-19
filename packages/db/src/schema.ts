import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  decimal,
  boolean,
  timestamp,
  date,
  time,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ─── Enums ───────────────────────────────────────────────
export const userRoleEnum = pgEnum("user_role", ["owner", "manager", "cashier"]);
export const orderTypeEnum = pgEnum("order_type", ["dine_in", "take_away"]);
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "preparing",
  "ready",
  "completed",
  "cancelled",
]);
export const paymentMethodEnum = pgEnum("payment_method", [
  "cash",
  "qris",
  "ewallet",
]);
export const tableStatusEnum = pgEnum("table_status", [
  "available",
  "occupied",
  "reserved",
]);
export const transactionTypeEnum = pgEnum("transaction_type", [
  "income",
  "expense",
]);
export const promotionTypeEnum = pgEnum("promotion_type", [
  "percentage",
  "fixed",
]);
export const attendanceStatusEnum = pgEnum("attendance_status", [
  "present",
  "absent",
  "late",
  "leave",
]);
export const inventoryLogTypeEnum = pgEnum("inventory_log_type", [
  "in",
  "out",
  "auto_deduct",
  "return"
]);

// ─── Users ───────────────────────────────────────────────
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: text("password").notNull(),
  role: userRoleEnum("role").notNull().default("cashier"),
  phone: varchar("phone", { length: 20 }),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Categories ──────────────────────────────────────────
export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  icon: varchar("icon", { length: 50 }),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Products ────────────────────────────────────────────
export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  categoryId: uuid("category_id")
    .references(() => categories.id)
    .notNull(),
  price: decimal("price", { precision: 12, scale: 2 }).notNull(),
  spicyLevel: integer("spicy_level").notNull().default(0), // 0-5
  image: text("image"),
  isAvailable: boolean("is_available").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Tables (Dine-in) ───────────────────────────────────
export const tables = pgTable("tables", {
  id: uuid("id").defaultRandom().primaryKey(),
  number: integer("number").notNull().unique(),
  capacity: integer("capacity").notNull().default(4),
  status: tableStatusEnum("status").notNull().default("available"),
});

// ─── Orders ──────────────────────────────────────────────
export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderNumber: varchar("order_number", { length: 20 }).notNull().unique(),
  type: orderTypeEnum("type").notNull(),
  tableId: uuid("table_id").references(() => tables.id),
  status: orderStatusEnum("status").notNull().default("pending"),
  subtotal: decimal("subtotal", { precision: 12, scale: 2 }).notNull(),
  discountAmount: decimal("discount_amount", { precision: 12, scale: 2 }).default("0"),
  taxAmount: decimal("tax_amount", { precision: 12, scale: 2 }).default("0"),
  totalAmount: decimal("total_amount", { precision: 12, scale: 2 }).notNull(),
  paymentMethod: paymentMethodEnum("payment_method"),
  cashierId: uuid("cashier_id")
    .references(() => users.id)
    .notNull(),
  promotionId: uuid("promotion_id").references(() => promotions.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Order Items ─────────────────────────────────────────
export const orderItems = pgTable("order_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id")
    .references(() => orders.id)
    .notNull(),
  productId: uuid("product_id")
    .references(() => products.id)
    .notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 12, scale: 2 }).notNull(),
  subtotal: decimal("subtotal", { precision: 12, scale: 2 }).notNull(),
  notes: text("notes"),
});

// ─── Inventory (Bahan Baku) ──────────────────────────────
export const inventory = pgTable("inventory", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  stock: integer("stock").notNull().default(0),
  purchasePrice: decimal("purchase_price", { precision: 12, scale: 2 }).notNull().default("0"),
  minStock: integer("min_stock").notNull().default(10),
  unit: varchar("unit", { length: 50 }).notNull().default("pcs"),
  lastRestocked: timestamp("last_restocked"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Recipes ─────────────────────────────────────────────
export const recipes = pgTable("recipes", {
  id: uuid("id").defaultRandom().primaryKey(),
  productId: uuid("product_id")
    .references(() => products.id)
    .notNull(),
  inventoryId: uuid("inventory_id")
    .references(() => inventory.id)
    .notNull(),
  quantityRequired: decimal("quantity_required", { precision: 10, scale: 2 }).notNull(),
});

// ─── Inventory Logs ──────────────────────────────────────
export const inventoryLogs = pgTable("inventory_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  inventoryId: uuid("inventory_id")
    .references(() => inventory.id)
    .notNull(),
  type: inventoryLogTypeEnum("type").notNull(),
  amount: integer("amount").notNull(),
  description: text("description"),
  orderId: uuid("order_id").references(() => orders.id), // Link if auto_deduct
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Suppliers ───────────────────────────────────────────
export const suppliers = pgTable("suppliers", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  email: varchar("email", { length: 255 }),
  address: text("address"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Transactions (Finance) ─────────────────────────────
export const transactions = pgTable("transactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: transactionTypeEnum("type").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  description: text("description"),
  orderId: uuid("order_id").references(() => orders.id),
  date: date("date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Employees ───────────────────────────────────────────
export const employees = pgTable("employees", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull()
    .unique(),
  position: varchar("position", { length: 100 }).notNull(),
  salary: decimal("salary", { precision: 12, scale: 2 }).notNull(),
  joinDate: date("join_date").notNull(),
  isActive: boolean("is_active").notNull().default(true),
});

// ─── Attendance ──────────────────────────────────────────
export const attendance = pgTable("attendance", {
  id: uuid("id").defaultRandom().primaryKey(),
  employeeId: uuid("employee_id")
    .references(() => employees.id)
    .notNull(),
  date: date("date").notNull(),
  clockIn: time("clock_in"),
  clockOut: time("clock_out"),
  status: attendanceStatusEnum("status").notNull().default("present"),
});

// ─── Promotions ──────────────────────────────────────────
export const promotions = pgTable("promotions", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  type: promotionTypeEnum("type").notNull(),
  value: decimal("value", { precision: 12, scale: 2 }).notNull(),
  minOrderAmount: decimal("min_order_amount", { precision: 12, scale: 2 }),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Relations ───────────────────────────────────────────
export const usersRelations = relations(users, ({ one, many }) => ({
  employee: one(employees, { fields: [users.id], references: [employees.userId] }),
  orders: many(orders),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, { fields: [products.categoryId], references: [categories.id] }),
  recipes: many(recipes),
  orderItems: many(orderItems),
}));

export const inventoryRelations = relations(inventory, ({ many }) => ({
  recipes: many(recipes),
  logs: many(inventoryLogs),
}));

export const recipesRelations = relations(recipes, ({ one }) => ({
  product: one(products, { fields: [recipes.productId], references: [products.id] }),
  inventory: one(inventory, { fields: [recipes.inventoryId], references: [inventory.id] }),
}));

export const inventoryLogsRelations = relations(inventoryLogs, ({ one }) => ({
  inventory: one(inventory, { fields: [inventoryLogs.inventoryId], references: [inventory.id] }),
  order: one(orders, { fields: [inventoryLogs.orderId], references: [orders.id] }),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  cashier: one(users, { fields: [orders.cashierId], references: [users.id] }),
  table: one(tables, { fields: [orders.tableId], references: [tables.id] }),
  promotion: one(promotions, { fields: [orders.promotionId], references: [promotions.id] }),
  items: many(orderItems),
  transactions: many(transactions),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
  product: one(products, { fields: [orderItems.productId], references: [products.id] }),
}));

export const employeesRelations = relations(employees, ({ one, many }) => ({
  user: one(users, { fields: [employees.userId], references: [users.id] }),
  attendance: many(attendance),
}));

export const attendanceRelations = relations(attendance, ({ one }) => ({
  employee: one(employees, { fields: [attendance.employeeId], references: [employees.id] }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  order: one(orders, { fields: [transactions.orderId], references: [orders.id] }),
}));
