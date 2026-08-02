import { Router } from "express";

import { CategoryController } from "../controllers/category/CategoryController.js";
import { authenticate } from "../middleware/auth.js";

const categoryRoutes = Router();
const categoryController = new CategoryController();

categoryRoutes.post(
  "/",
  authenticate,
  categoryController.create.bind(categoryController),
);
categoryRoutes.get(
  "/",
  authenticate,
  categoryController.list.bind(categoryController),
);
categoryRoutes.get(
  "/:id",
  authenticate,
  categoryController.show.bind(categoryController),
);
categoryRoutes.put(
  "/:id",
  authenticate,
  categoryController.update.bind(categoryController),
);
categoryRoutes.delete(
  "/:id",
  authenticate,
  categoryController.delete.bind(categoryController),
);

export { categoryRoutes };
