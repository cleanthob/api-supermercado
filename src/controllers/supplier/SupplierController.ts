import { Request, Response } from "express";

import {
  createSupplierSchema,
  updateSupplierSchema,
} from "../../schemas/supplier.schema.js";
import { SupplierService } from "../../services/supplier/SupplierService.js";

export class SupplierController {
  private service: SupplierService;

  constructor() {
    this.service = new SupplierService();
  }

  async create(req: Request, res: Response) {
    try {
      const data = createSupplierSchema.parse(req.body);
      const supplier = await this.service.create({
        name: data.name,
        document: data.document ?? null,
        email: data.email?.trim() ? data.email : null,
        phone: data.phone ?? null,
      });

      return res.status(201).json(supplier);
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error ? error.message : "Erro ao criar fornecedor",
      });
    }
  }

  async list(req: Request, res: Response) {
    const suppliers = await this.service.list();
    return res.json(suppliers);
  }

  async show(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    const supplier = await this.service.show(id);

    if (!supplier) {
      return res.status(404).json({ message: "Fornecedor não encontrado" });
    }

    return res.json(supplier);
  }

  async update(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    try {
      const data = updateSupplierSchema.parse(req.body);
      const supplier = await this.service.update(id, {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.document !== undefined
          ? { document: data.document ?? null }
          : {}),
        ...(data.email !== undefined
          ? { email: data.email?.trim() ? data.email : null }
          : {}),
        ...(data.phone !== undefined ? { phone: data.phone ?? null } : {}),
      });

      return res.json(supplier);
    } catch {
      return res.status(404).json({ message: "Fornecedor não encontrado" });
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
      return res.status(404).json({ message: "Fornecedor não encontrado" });
    }
  }
}
