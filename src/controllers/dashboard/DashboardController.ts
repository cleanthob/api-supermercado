import { Request, Response } from "express";

import { DashboardService } from "../../services/dashboard/DashboardService.js";

export class DashboardController {
  private service: DashboardService;

  constructor() {
    this.service = new DashboardService();
  }

  async summary(req: Request, res: Response) {
    const summary = await this.service.summary();

    return res.json(summary);
  }

  async topProducts(req: Request, res: Response) {
    const products = await this.service.topProducts();

    return res.json(products);
  }

  async lowStock(req: Request, res: Response) {
    const products = await this.service.lowStock();

    return res.json(products);
  }
}
