import { prisma } from "../../lib/prisma.js";

export class ProductService {
  async create(data: {
    name: string;
    description?: string | null;
    barcode: string;
    price: number;
    costPrice: number;
    stock?: number;
    minimumStock?: number;
    categoryId: string;
    supplierId?: string | null;
  }) {
    return prisma.product.create({
      data: {
        ...data,
        stock: data.stock ?? 0,
        minimumStock: data.minimumStock ?? 5,
      },
    });
  }

  async list() {
    return prisma.product.findMany({
      include: {
        category: true,
        supplier: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async show(id: string) {
    return prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        supplier: true,
      },
    });
  }

  async update(
    id: string,
    data: Partial<{
      name: string;
      description: string | null;
      barcode: string;
      price: number;
      costPrice: number;
      stock: number;
      minimumStock: number;
      categoryId: string;
      supplierId: string | null;
    }>,
  ) {
    return prisma.product.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.product.delete({ where: { id } });
  }
}
