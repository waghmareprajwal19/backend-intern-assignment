import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import taskRoutes from "../modules/tasks/task.routes";

const v1Router = Router();

v1Router.use("/auth", authRoutes);
v1Router.use("/tasks", taskRoutes);

v1Router.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "API is running",
    version: "v1",
    timestamp: new Date().toISOString(),
  });
});

export { v1Router };
