import { Router } from "express";

import { DashboardController } from "../controllers/dashboard/DashboardController.js";
import { authenticate } from "../middleware/auth.js";

const dashboardRoutes = Router();
const dashboardController = new DashboardController();

dashboardRoutes.get(
  "/",
  authenticate,
  dashboardController.summary.bind(dashboardController),
);
dashboardRoutes.get(
  "/top-products",
  authenticate,
  dashboardController.topProducts.bind(dashboardController),
);
dashboardRoutes.get(
  "/low-stock",
  authenticate,
  dashboardController.lowStock.bind(dashboardController),
);

export { dashboardRoutes };
