import { prisma } from "../../lib/prisma.js";

export class CategoryService {
  async create(data: { name: string }) {
    return prisma.category.create({ data });
  }

  async list() {
    return prisma.category.findMany({ orderBy: { createdAt: "desc" } });
  }

  async show(id: string) {
    return prisma.category.findUnique({ where: { id } });
  }

  async update(id: string, data: { name?: string }) {
    return prisma.category.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.category.delete({ where: { id } });
  }
}
