import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
});

export const updateCategorySchema = createCategorySchema.partial();
