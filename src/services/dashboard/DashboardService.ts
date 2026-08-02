import { prisma } from "../../lib/prisma.js";

export class DashboardService {
  async summary() {
    const [
      productsCount,
      customersCount,
      suppliersCount,
      salesCount,
      lowStockProducts,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.customer.count(),
      prisma.supplier.count(),
      prisma.sale.count(),
      prisma.product.findMany({
        where: {
          stock: { lte: 5 },
        },
        take: 5,
      }),
    ]);

    return {
      productsCount,
      customersCount,
      suppliersCount,
      salesCount,
      lowStockProducts,
    };
  }

  async topProducts() {
    return prisma.product.findMany({
      orderBy: { stock: "desc" },
      take: 5,
      include: { category: true },
    });
  }

  async lowStock() {
    return prisma.product.findMany({
      where: {
        stock: { lte: 5 },
      },
      orderBy: { stock: "asc" },
      include: { category: true },
    });
  }
}
