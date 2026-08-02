import { Request, Response } from "express";

import {
  createStockEntrySchema,
  createStockExitSchema,
} from "../../schemas/stock.schema.js";
import { StockService } from "../../services/stock/StockService.js";

export class StockController {
  private service: StockService;

  constructor() {
    this.service = new StockService();
  }

  async createEntry(req: Request, res: Response) {
    try {
      const { productId, quantity, reason } = createStockEntrySchema.parse(
        req.body,
      );

      const result = await this.service.createEntry(
        productId,
        quantity,
        reason,
      );

      return res.status(201).json(result);
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error ? error.message : "Erro ao registrar entrada",
      });
    }
  }

  async createExit(req: Request, res: Response) {
    try {
      const { productId, quantity, reason } = createStockExitSchema.parse(
        req.body,
      );

      const result = await this.service.createExit(productId, quantity, reason);

      return res.status(201).json(result);
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error ? error.message : "Erro ao registrar saída",
      });
    }
  }

  async listMovements(req: Request, res: Response) {
    const movements = await this.service.listMovements();

    return res.json(movements);
  }

  async listProductMovements(req: Request, res: Response) {
    const productId = req.params.productId;

    if (Array.isArray(productId) || !productId) {
      return res.status(400).json({ message: "ID de produto inválido" });
    }

    const movements = await this.service.listProductMovements(productId);

    return res.json(movements);
  }
}
