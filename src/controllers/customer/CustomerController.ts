import { Request, Response } from "express";

import {
  createCustomerSchema,
  updateCustomerSchema,
} from "../../schemas/customer.schema.js";
import { CustomerService } from "../../services/customer/CustomerService.js";

export class CustomerController {
  private service: CustomerService;

  constructor() {
    this.service = new CustomerService();
  }

  async create(req: Request, res: Response) {
    try {
      const data = createCustomerSchema.parse(req.body);
      const customer = await this.service.create({
        name: data.name,
        document: data.document ?? null,
        email: data.email?.trim() ? data.email : null,
        phone: data.phone ?? null,
      });

      return res.status(201).json(customer);
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error ? error.message : "Erro ao criar cliente",
      });
    }
  }

  async list(req: Request, res: Response) {
    const customers = await this.service.list();
    return res.json(customers);
  }

  async show(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    const customer = await this.service.show(id);

    if (!customer) {
      return res.status(404).json({ message: "Cliente não encontrado" });
    }

    return res.json(customer);
  }

  async update(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    try {
      const data = updateCustomerSchema.parse(req.body);
      const customer = await this.service.update(id, {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.document !== undefined
          ? { document: data.document ?? null }
          : {}),
        ...(data.email !== undefined
          ? { email: data.email?.trim() ? data.email : null }
          : {}),
        ...(data.phone !== undefined ? { phone: data.phone ?? null } : {}),
      });

      return res.json(customer);
    } catch {
      return res.status(404).json({ message: "Cliente não encontrado" });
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
      return res.status(404).json({ message: "Cliente não encontrado" });
    }
  }
}
