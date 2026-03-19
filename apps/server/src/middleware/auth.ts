import { Router, type Request, type Response, type NextFunction } from "express";

// RBAC middleware factory
export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    // In production, extract user from Better-Auth session
    const userRole = (req as any).user?.role;

    if (!userRole) {
      // Development mode: allow all requests
      if (process.env.NODE_ENV !== "production") {
        return next();
      }
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!roles.includes(userRole)) {
      return res.status(403).json({ error: "Forbidden", message: `Required roles: ${roles.join(", ")}` });
    }

    next();
  };
}

// Auth session middleware placeholder
export function authSession(req: Request, _res: Response, next: NextFunction) {
  // In production, validate Better-Auth session token
  // For development, attach a mock user
  if (process.env.NODE_ENV !== "production") {
    (req as any).user = {
      id: "dev-user-001",
      name: "Dev Cashier",
      email: "dev@warungbujo.com",
      role: "owner",
    };
  }
  next();
}
