import { Router } from "express";

import { ProductController } from "../controllers/product/ProductController.js";
import { authenticate } from "../middleware/auth.js";

const productRoutes = Router();
const productController = new ProductController();

productRoutes.post(
  "/",
  authenticate,
  productController.create.bind(productController),
);
productRoutes.get(
  "/",
  authenticate,
  productController.list.bind(productController),
);
productRoutes.get(
  "/:id",
  authenticate,
  productController.show.bind(productController),
);
productRoutes.put(
  "/:id",
  authenticate,
  productController.update.bind(productController),
);
productRoutes.delete(
  "/:id",
  authenticate,
  productController.delete.bind(productController),
);

export { productRoutes };
