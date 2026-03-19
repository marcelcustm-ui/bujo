import { Router } from "express";
import { requireRole } from "../middleware/auth.js";

export const hrRouter = Router();

const mockEmployees = [
  { id: "emp-1", name: "Ahmad Rizky", position: "Kasir", salary: 2800000, joinDate: "2024-06-15", isActive: true },
  { id: "emp-2", name: "Siti Nurhaliza", position: "Kasir", salary: 2800000, joinDate: "2024-08-01", isActive: true },
  { id: "emp-3", name: "Budi Santoso", position: "Koki", salary: 3200000, joinDate: "2023-01-10", isActive: true },
  { id: "emp-4", name: "Dewi Lestari", position: "Koki", salary: 3200000, joinDate: "2024-03-20", isActive: true },
  { id: "emp-5", name: "Eko Prasetyo", position: "Manager", salary: 4500000, joinDate: "2023-06-01", isActive: true },
];

const mockAttendance = [
  { id: "att-1", employeeId: "emp-1", employeeName: "Ahmad Rizky", date: "2026-03-17", clockIn: "07:55", clockOut: "16:00", status: "present" },
  { id: "att-2", employeeId: "emp-2", employeeName: "Siti Nurhaliza", date: "2026-03-17", clockIn: "08:10", clockOut: null, status: "late" },
  { id: "att-3", employeeId: "emp-3", employeeName: "Budi Santoso", date: "2026-03-17", clockIn: "06:45", clockOut: null, status: "present" },
  { id: "att-4", employeeId: "emp-4", employeeName: "Dewi Lestari", date: "2026-03-17", clockIn: null, clockOut: null, status: "leave" },
  { id: "att-5", employeeId: "emp-5", employeeName: "Eko Prasetyo", date: "2026-03-17", clockIn: "07:50", clockOut: null, status: "present" },
];

// GET /api/hr/employees
hrRouter.get("/employees", requireRole("owner", "manager"), (_req, res) => {
  res.json({ employees: mockEmployees, total: mockEmployees.length });
});

// POST /api/hr/employees — Tambah Karyawan
hrRouter.post("/employees", requireRole("owner", "manager"), (req, res) => {
  const newEmployee = {
    id: `emp-${Date.now()}`,
    name: req.body.name,
    position: req.body.position,
    salary: Number(req.body.salary),
    joinDate: req.body.joinDate || new Date().toISOString().split("T")[0],
    isActive: true,
    email: req.body.email,
    role: req.body.role || "cashier",
    // In production, hash these!
    password: req.body.password,
    pin: req.body.pin,
  };
  mockEmployees.push(newEmployee);
  res.status(201).json({ message: "Employee created", employee: newEmployee });
});

// GET /api/hr/attendance
hrRouter.get("/attendance", requireRole("owner", "manager"), (_req, res) => {
  res.json({ attendance: mockAttendance, total: mockAttendance.length });
});

// POST /api/hr/attendance/clock-in
hrRouter.post("/attendance/clock-in", (req, res) => {
  const record = {
    id: `att-${Date.now()}`,
    employeeId: req.body.employeeId,
    date: new Date().toISOString().split("T")[0],
    clockIn: new Date().toTimeString().slice(0, 5),
    clockOut: null,
    status: "present",
  };
  res.status(201).json(record);
});

// POST /api/hr/attendance/clock-out
hrRouter.post("/attendance/clock-out", (req, res) => {
  res.json({
    employeeId: req.body.employeeId,
    clockOut: new Date().toTimeString().slice(0, 5),
  });
});

// GET /api/hr/payroll
hrRouter.get("/payroll", requireRole("owner"), (_req, res) => {
  const payroll = mockEmployees.map((emp) => ({
    employeeId: emp.id,
    name: emp.name,
    position: emp.position,
    baseSalary: emp.salary,
    daysWorked: 22,
    overtime: 0,
    deductions: 0,
    netSalary: emp.salary,
  }));

  res.json({
    period: "Maret 2026",
    payroll,
    totalPayroll: payroll.reduce((s, p) => s + p.netSalary, 0),
  });
});
