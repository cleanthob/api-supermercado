import { prisma } from "../../lib/prisma.js";

export class SaleService {
  async create(data: {
    customerId?: string | null;
    userId: string;
    paymentMethod: "CASH" | "PIX" | "CREDIT_CARD" | "DEBIT_CARD";
    discount?: number;
    items: Array<{
      productId: string;
      quantity: number;
      unitPrice: number;
    }>;
  }) {
    const subtotal = data.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );
    const discount = data.discount ?? 0;
    const total = subtotal - discount;

    return prisma.sale.create({
      data: {
        subtotal,
        discount,
        total,
        paymentMethod: data.paymentMethod,
        userId: data.userId,
        customerId: data.customerId ?? null,
        items: {
          create: data.items.map((item) => ({
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            total: item.unitPrice * item.quantity,
            productId: item.productId,
          })),
        },
      },
      include: { items: true },
    });
  }

  async list() {
    return prisma.sale.findMany({
      include: {
        customer: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        items: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async show(id: string) {
    return prisma.sale.findUnique({
      where: { id },
      include: {
        customer: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        items: { include: { product: true } },
      },
    });
  }

  async cancel(id: string) {
    return prisma.sale.update({
      where: { id },
      data: { status: "CANCELLED" },
    });
  }
}
