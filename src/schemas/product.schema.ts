import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  description: z.string().optional(),
  barcode: z.string().min(1, "Código de barras é obrigatório"),
  price: z.coerce.number().positive("Preço deve ser maior que zero"),
  costPrice: z.coerce.number().nonnegative("Custo não pode ser negativo"),
  stock: z.coerce
    .number()
    .int()
    .nonnegative("Estoque não pode ser negativo")
    .optional(),
  minimumStock: z.coerce
    .number()
    .int()
    .nonnegative("Estoque mínimo não pode ser negativo")
    .optional(),
  categoryId: z.string().min(1, "Categoria é obrigatória"),
  supplierId: z.string().optional(),
});

export const updateProductSchema = createProductSchema.partial();
