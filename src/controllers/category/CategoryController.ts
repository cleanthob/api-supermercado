import { Request, Response } from "express";

import {
  createCategorySchema,
  updateCategorySchema,
} from "../../schemas/category.schema.js";
import { CategoryService } from "../../services/category/CategoryService.js";

export class CategoryController {
  private service: CategoryService;

  constructor() {
    this.service = new CategoryService();
  }

  async create(req: Request, res: Response) {
    try {
      const data = createCategorySchema.parse(req.body);
      const category = await this.service.create(data);

      return res.status(201).json(category);
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error ? error.message : "Erro ao criar categoria",
      });
    }
  }

  async list(req: Request, res: Response) {
    const categories = await this.service.list();

    return res.json(categories);
  }

  async show(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    const category = await this.service.show(id);

    if (!category) {
      return res.status(404).json({ message: "Categoria não encontrada" });
    }

    return res.json(category);
  }

  async update(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    try {
      const data = updateCategorySchema.parse(req.body);
      const category = await this.service.update(id, {
        ...(data.name !== undefined ? { name: data.name } : {}),
      });

      return res.json(category);
    } catch {
      return res.status(404).json({ message: "Categoria não encontrada" });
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
      return res.status(404).json({ message: "Categoria não encontrada" });
    }
  }
}
