import cors from "cors";
import express from "express";

import { authRoutes } from "./routes/auth.routes.js";
import { categoryRoutes } from "./routes/category.routes.js";
import { customerRoutes } from "./routes/customer.routes.js";
import { dashboardRoutes } from "./routes/dashboard.routes.js";
import { productRoutes } from "./routes/product.routes.js";
import { saleRoutes } from "./routes/sale.routes.js";
import { stockRoutes } from "./routes/stock.routes.js";
import { supplierRoutes } from "./routes/supplier.routes.js";
import { userRoutes } from "./routes/user.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  return res.json({
    message: "Supermarket API",
  });
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/customers", customerRoutes);
app.use("/suppliers", supplierRoutes);
app.use("/stock", stockRoutes);
app.use("/sales", saleRoutes);
app.use("/dashboard", dashboardRoutes);

export default app;
