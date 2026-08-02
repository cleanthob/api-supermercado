import { prisma } from "../../lib/prisma.js";

export class SupplierService {
  async create(data: {
    name: string;
    document?: string | null;
    email?: string | null;
    phone?: string | null;
  }) {
    return prisma.supplier.create({ data });
  }

  async list() {
    return prisma.supplier.findMany({ orderBy: { createdAt: "desc" } });
  }

  async show(id: string) {
    return prisma.supplier.findUnique({ where: { id } });
  }

  async update(
    id: string,
    data: Partial<{
      name: string;
      document: string | null;
      email: string | null;
      phone: string | null;
    }>,
  ) {
    return prisma.supplier.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.supplier.delete({ where: { id } });
  }
}
