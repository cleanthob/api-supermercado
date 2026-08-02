import { Router } from "express";

import { CustomerController } from "../controllers/customer/CustomerController.js";
import { authenticate } from "../middleware/auth.js";

const customerRoutes = Router();
const customerController = new CustomerController();

customerRoutes.post(
  "/",
  authenticate,
  customerController.create.bind(customerController),
);
customerRoutes.get(
  "/",
  authenticate,
  customerController.list.bind(customerController),
);
customerRoutes.get(
  "/:id",
  authenticate,
  customerController.show.bind(customerController),
);
customerRoutes.put(
  "/:id",
  authenticate,
  customerController.update.bind(customerController),
);
customerRoutes.delete(
  "/:id",
  authenticate,
  customerController.delete.bind(customerController),
);

export { customerRoutes };
