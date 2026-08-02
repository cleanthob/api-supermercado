import { z } from "zod";

const saleItemSchema = z.object({
  productId: z.string().min(1, "Produto é obrigatório"),
  quantity: z.coerce
    .number()
    .int()
    .positive("Quantidade deve ser maior que zero"),
  unitPrice: z.coerce
    .number()
    .positive("Preço unitário deve ser maior que zero"),
});

export const createSaleSchema = z.object({
  customerId: z.string().optional(),
  userId: z.string().min(1, "Usuário é obrigatório"),
  paymentMethod: z.enum(["CASH", "PIX", "CREDIT_CARD", "DEBIT_CARD"]),
  discount: z.coerce
    .number()
    .nonnegative("Desconto não pode ser negativo")
    .optional(),
  items: z.array(saleItemSchema).min(1, "Adicione pelo menos um item"),
});
