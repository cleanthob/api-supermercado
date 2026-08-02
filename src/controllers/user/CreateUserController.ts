import { Request, Response } from "express";

import { createUserSchema } from "../../schemas/user.schema.js";
import { CreateUserService } from "../../services/user/CreateUserService.js";

export class CreateUserController {
  async handle(req: Request, res: Response) {
    const data = createUserSchema.parse(req.body);

    const service = new CreateUserService();

    const user = await service.execute(data);

    return res.status(201).json(user);
  }
}
