import { prisma } from "../../lib/prisma.js";

export class CustomerService {
  async create(data: {
    name: string;
    document?: string | null;
    email?: string | null;
    phone?: string | null;
  }) {
    return prisma.customer.create({ data });
  }

  async list() {
    return prisma.customer.findMany({ orderBy: { createdAt: "desc" } });
  }

  async show(id: string) {
    return prisma.customer.findUnique({ where: { id } });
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
    return prisma.customer.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.customer.delete({ where: { id } });
  }
}
