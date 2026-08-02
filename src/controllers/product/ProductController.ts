import { Request, Response } from "express";

import {
  createProductSchema,
  updateProductSchema,
} from "../../schemas/product.schema.js";
import { ProductService } from "../../services/product/ProductService.js";

export class ProductController {
  private service: ProductService;

  constructor() {
    this.service = new ProductService();
  }

  async create(req: Request, res: Response) {
    try {
      const data = createProductSchema.parse(req.body);
      const product = await this.service.create({
        name: data.name,
        description: data.description ?? null,
        barcode: data.barcode,
        price: data.price,
        costPrice: data.costPrice,
        stock: data.stock ?? 0,
        minimumStock: data.minimumStock ?? 5,
        categoryId: data.categoryId,
        supplierId: data.supplierId ?? null,
      });

      return res.status(201).json(product);
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error ? error.message : "Erro ao criar produto",
      });
    }
  }

  async list(req: Request, res: Response) {
    const products = await this.service.list();

    return res.json(products);
  }

  async show(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    const product = await this.service.show(id);

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    return res.json(product);
  }

  async update(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    try {
      const data = updateProductSchema.parse(req.body);
      const product = await this.service.update(id, {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.description !== undefined
          ? { description: data.description ?? null }
          : {}),
        ...(data.barcode !== undefined ? { barcode: data.barcode } : {}),
        ...(data.price !== undefined ? { price: data.price } : {}),
        ...(data.costPrice !== undefined ? { costPrice: data.costPrice } : {}),
        ...(data.stock !== undefined ? { stock: data.stock } : {}),
        ...(data.minimumStock !== undefined
          ? { minimumStock: data.minimumStock }
          : {}),
        ...(data.categoryId !== undefined
          ? { categoryId: data.categoryId }
          : {}),
        ...(data.supplierId !== undefined
          ? { supplierId: data.supplierId ?? null }
          : {}),
      });

      return res.json(product);
    } catch {
      return res.status(404).json({ message: "Produto não encontrado" });
    }
  }

  async delete(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    try {
      await this.service.delete(id);
      return res.status(204).send();
    } catch {
      return res.status(404).json({ message: "Produto não encontrado" });
    }
  }
}
