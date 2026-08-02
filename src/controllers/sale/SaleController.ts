import { Request, Response } from "express";

import { createSaleSchema } from "../../schemas/sale.schema.js";
import { SaleService } from "../../services/sale/SaleService.js";

export class SaleController {
  private service: SaleService;

  constructor() {
    this.service = new SaleService();
  }

  async create(req: Request, res: Response) {
    try {
      const { customerId, userId, paymentMethod, items, discount } =
        createSaleSchema.parse(req.body);

      const sale = await this.service.create({
        customerId: customerId ?? null,
        userId,
        paymentMethod,
        discount: discount ?? 0,
        items: items.map((item: any) => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: Number(item.unitPrice),
        })),
      });

      return res.status(201).json(sale);
    } catch (error) {
      return res.status(400).json({
        message: error instanceof Error ? error.message : "Erro ao criar venda",
      });
    }
  }

  async list(req: Request, res: Response) {
    const sales = await this.service.list();

    return res.json(sales);
  }

  async show(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    const sale = await this.service.show(id);

    if (!sale) {
      return res.status(404).json({ message: "Venda não encontrada" });
    }

    return res.json(sale);
  }

  async cancel(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID inválido" });
    }

    try {
      const sale = await this.service.cancel(id);

      return res.json(sale);
    } catch {
      return res.status(404).json({ message: "Venda não encontrada" });
    }
  }
}
