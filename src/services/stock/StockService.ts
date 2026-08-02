import { prisma } from "../../lib/prisma.js";

export class StockService {
  async createEntry(
    productId: string,
    quantity: number,
    reason?: string | null,
  ) {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new Error("Produto não encontrado");
    }

    return prisma.$transaction(async (tx) => {
      const movement = await tx.stockMovement.create({
        data: {
          type: "ENTRY",
          quantity,
          reason: reason ?? null,
          productId,
        },
      });

      const updatedProduct = await tx.product.update({
        where: { id: productId },
        data: {
          stock: {
            increment: quantity,
          },
        },
      });

      return { movement, updatedProduct };
    });
  }

  async createExit(
    productId: string,
    quantity: number,
    reason?: string | null,
  ) {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new Error("Produto não encontrado");
    }

    if (product.stock < quantity) {
      throw new Error("Estoque insuficiente");
    }

    return prisma.$transaction(async (tx) => {
      const movement = await tx.stockMovement.create({
        data: {
          type: "SALE",
          quantity,
          reason: reason ?? null,
          productId,
        },
      });

      const updatedProduct = await tx.product.update({
        where: { id: productId },
        data: {
          stock: {
            decrement: quantity,
          },
        },
      });

      return { movement, updatedProduct };
    });
  }

  async listMovements() {
    return prisma.stockMovement.findMany({
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async listProductMovements(productId: string) {
    return prisma.stockMovement.findMany({
      where: { productId },
      orderBy: { createdAt: "desc" },
    });
  }
}
