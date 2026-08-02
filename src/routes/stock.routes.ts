import { Router } from "express";

import { StockController } from "../controllers/stock/StockController.js";
import { authenticate } from "../middleware/auth.js";

const stockRoutes = Router();
const stockController = new StockController();

stockRoutes.post(
  "/entries",
  authenticate,
  stockController.createEntry.bind(stockController),
);
stockRoutes.post(
  "/exits",
  authenticate,
  stockController.createExit.bind(stockController),
);
stockRoutes.get(
  "/movements",
  authenticate,
  stockController.listMovements.bind(stockController),
);
stockRoutes.get(
  "/products/:productId",
  authenticate,
  stockController.listProductMovements.bind(stockController),
);

export { stockRoutes };
