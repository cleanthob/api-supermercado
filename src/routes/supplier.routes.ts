import { Router } from "express";

import { SupplierController } from "../controllers/supplier/SupplierController.js";
import { authenticate } from "../middleware/auth.js";

const supplierRoutes = Router();
const supplierController = new SupplierController();

supplierRoutes.post(
  "/",
  authenticate,
  supplierController.create.bind(supplierController),
);
supplierRoutes.get(
  "/",
  authenticate,
  supplierController.list.bind(supplierController),
);
supplierRoutes.get(
  "/:id",
  authenticate,
  supplierController.show.bind(supplierController),
);
supplierRoutes.put(
  "/:id",
  authenticate,
  supplierController.update.bind(supplierController),
);
supplierRoutes.delete(
  "/:id",
  authenticate,
  supplierController.delete.bind(supplierController),
);

export { supplierRoutes };
