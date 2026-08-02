import { Request, Response } from "express";

import { prisma } from "../../lib/prisma.js";
import { CreateUserService } from "../../services/user/CreateUserService.js";

export class UserController {
  async create(req: Request, res: Response) {
    try {
      const service = new CreateUserService();
      const user = await service.execute(req.body);

      return res.status(201).json(user);
    } catch (error) {
      return res.status(400).json({
        message:
          error instanceof Error ? error.message : "Erro ao criar usuário",
      });
    }
  }

  async list(req: Request, res: Response) {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json(users);
  }

  async show(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID de usuário inválido" });
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    return res.json(user);
  }

  async update(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID de usuário inválido" });
    }

    try {
      const user = await prisma.user.update({
        where: { id },
        data: {
          name: req.body.name,
          email: req.body.email,
          role: req.body.role,
        },
      });

      return res.json(user);
    } catch {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
  }

  async delete(req: Request, res: Response) {
    const id = req.params.id;

    if (Array.isArray(id) || !id) {
      return res.status(400).json({ message: "ID de usuário inválido" });
    }

    try {
      await prisma.user.delete({ where: { id } });
      return res.status(204).send();
    } catch {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
  }
}
