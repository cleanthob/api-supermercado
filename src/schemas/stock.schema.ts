import { z } from "zod";

export const createStockEntrySchema = z.object({
  productId: z.string().min(1, "Produto é obrigatório"),
  quantity: z.coerce
    .number()
    .int()
    .positive("Quantidade deve ser maior que zero"),
  reason: z.string().optional(),
});

export const createStockExitSchema = createStockEntrySchema;
