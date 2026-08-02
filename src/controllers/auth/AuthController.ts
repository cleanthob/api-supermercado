import { Request, Response } from "express";

import { loginSchema } from "../../schemas/auth.schema.js";
import { AuthService } from "../../services/auth/AuthService.js";

export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const data = loginSchema.parse(req.body);
      const service = new AuthService();
      const result = await service.execute(data);

      return res.json(result);
    } catch (error) {
      return res.status(401).json({
        message: error instanceof Error ? error.message : "Erro ao autenticar",
      });
    }
  }
}
