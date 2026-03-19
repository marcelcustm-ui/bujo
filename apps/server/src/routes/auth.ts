import { Router } from "express";

export const authRouter = Router();

// ─── Better-Auth Integration Scaffold ────────────────────
// In production, configure Better-Auth with:
// import { betterAuth } from "better-auth";
// const auth = betterAuth({ database: ..., emailAndPassword: { enabled: true } });

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Placeholder: validate against Better-Auth
  // For dev, return mock session
  res.json({
    user: {
      id: "dev-user-001",
      name: "Admin Bujo",
      email: email || "admin@warungbujo.com",
      role: "owner",
    },
    token: "dev-session-token",
  });
});

authRouter.post("/logout", (_req, res) => {
  res.json({ success: true });
});

authRouter.get("/session", (req, res) => {
  res.json({
    user: (req as any).user || null,
  });
});
