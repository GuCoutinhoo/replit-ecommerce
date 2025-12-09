import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerCpf: text("customer_cpf").notNull(),
  
  // Endereço
  cep: text("cep").notNull(),
  address: text("address").notNull(),
  number: text("number").notNull(),
  complement: text("complement"),
  neighborhood: text("neighborhood").notNull(),
  city: text("city").notNull(),
  
  // Pedido
  items: text("items").notNull(), // JSON stringified
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  shipping: decimal("shipping", { precision: 10, scale: 2 }).notNull().default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  
  // Pagamento Mercado Pago
  paymentMethod: text("payment_method").notNull(), // credit_card, pix, boleto
  paymentStatus: text("payment_status").notNull().default("pending"), // pending, approved, rejected, cancelled
  mercadoPagoId: text("mercado_pago_id"), // ID do pagamento no Mercado Pago
  mercadoPagoStatus: text("mercado_pago_status"), // Status retornado pelo MP
  
  // Dados específicos do PIX
  pixQrCode: text("pix_qr_code"), // QR Code base64 para pagamento PIX
  pixQrCodeBase64: text("pix_qr_code_base64"), // Imagem do QR Code
  pixCopyPaste: text("pix_copy_paste"), // Código PIX copia e cola
  
  // Dados específicos do Boleto
  boletoUrl: text("boleto_url"), // URL do boleto
  boletoBarcode: text("boleto_barcode"), // Código de barras do boleto
  
  // Timestamps
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

// Schema para criação de pagamento
export const createPaymentSchema = z.object({
  // Dados do cliente
  customerName: z.string().min(3, "Nome completo é obrigatório"),
  customerEmail: z.string().email("Email inválido"),
  customerPhone: z.string().min(10, "Telefone inválido"),
  customerCpf: z.string().min(11, "CPF inválido"),
  
  // Endereço
  cep: z.string().min(8, "CEP inválido"),
  address: z.string().min(3, "Endereço é obrigatório"),
  number: z.string().min(1, "Número é obrigatório"),
  complement: z.string().optional(),
  neighborhood: z.string().min(3, "Bairro é obrigatório"),
  city: z.string().min(3, "Cidade é obrigatória"),
  
  // Itens do carrinho
  items: z.array(z.object({
    id: z.number(),
    name: z.string(),
    price: z.number(),
    quantity: z.number(),
    image: z.string().optional(),
  })),
  
  // Método de pagamento
  paymentMethod: z.enum(["credit_card", "pix", "boleto"]),
  
  // Dados do cartão (opcional, apenas para credit_card)
  cardNumber: z.string().optional(),
  cardholderName: z.string().optional(),
  cardExpirationMonth: z.string().optional(),
  cardExpirationYear: z.string().optional(),
  cardCvv: z.string().optional(),
  installments: z.number().optional(),
});

export type CreatePayment = z.infer<typeof createPaymentSchema>;
