import { Router } from "express";

import { SaleController } from "../controllers/sale/SaleController.js";
import { authenticate } from "../middleware/auth.js";

const saleRoutes = Router();
const saleController = new SaleController();

saleRoutes.post("/", authenticate, saleController.create.bind(saleController));
saleRoutes.get("/", authenticate, saleController.list.bind(saleController));
saleRoutes.get("/:id", authenticate, saleController.show.bind(saleController));
saleRoutes.patch(
  "/:id/cancel",
  authenticate,
  saleController.cancel.bind(saleController),
);

export { saleRoutes };
