import { Router } from "express";

import { UserController } from "../controllers/user/UserController.js";
import { authenticate } from "../middleware/auth.js";

const userRoutes = Router();
const userController = new UserController();

userRoutes.post("/", userController.create.bind(userController));
userRoutes.get("/", authenticate, userController.list.bind(userController));
userRoutes.get("/:id", authenticate, userController.show.bind(userController));
userRoutes.put(
  "/:id",
  authenticate,
  userController.update.bind(userController),
);
userRoutes.delete(
  "/:id",
  authenticate,
  userController.delete.bind(userController),
);

export { userRoutes };
