import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createPaymentSchema } from "@shared/schema";
import { 
  createPixPayment, 
  createBoletoPayment, 
  createCardPayment,
  createCheckoutPreference,
  getPaymentStatus 
} from "./mercadopago";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // ============================================
  // CRIAR PEDIDO E PROCESSAR PAGAMENTO
  // ============================================
  app.post("/api/checkout", async (req, res) => {
    try {
      // Valida os dados recebidos
      const validatedData = createPaymentSchema.parse(req.body);
      
      // Calcula totais
      const subtotal = validatedData.items.reduce(
        (sum, item) => sum + (item.price * item.quantity), 
        0
      );
      const shipping = subtotal >= 299 ? 0 : 0; // Frete grátis acima de 299
      const total = subtotal + shipping;

      // Cria o pedido no banco de dados
      const order = await storage.createOrder({
        customerName: validatedData.customerName,
        customerEmail: validatedData.customerEmail,
        customerPhone: validatedData.customerPhone,
        customerCpf: validatedData.customerCpf,
        cep: validatedData.cep,
        address: validatedData.address,
        number: validatedData.number,
        complement: validatedData.complement || null,
        neighborhood: validatedData.neighborhood,
        city: validatedData.city,
        items: JSON.stringify(validatedData.items),
        subtotal: subtotal.toString(),
        shipping: shipping.toString(),
        total: total.toString(),
        paymentMethod: validatedData.paymentMethod,
        paymentStatus: "pending",
        mercadoPagoId: null,
        mercadoPagoStatus: null,
        pixQrCode: null,
        pixQrCodeBase64: null,
        pixCopyPaste: null,
        boletoUrl: null,
        boletoBarcode: null,
      });

      // Processa o pagamento com base no método escolhido
      let paymentResult;
      
      switch (validatedData.paymentMethod) {
        case 'pix':
          paymentResult = await createPixPayment(validatedData, order.id);
          break;
        case 'boleto':
          paymentResult = await createBoletoPayment(validatedData, order.id);
          break;
        case 'credit_card':
          paymentResult = await createCardPayment(validatedData, order.id);
          break;
        default:
          // Fallback: Usa Checkout Pro (redireciona para página do MP)
          paymentResult = await createCheckoutPreference(validatedData, order.id);
      }

      if (!paymentResult.success) {
        return res.status(400).json({
          success: false,
          error: paymentResult.error,
        });
      }

      // Atualiza o pedido com os dados do pagamento
      await storage.updateOrderPaymentStatus(
        order.id,
        paymentResult.status || 'pending',
        {
          mercadoPagoId: paymentResult.paymentId,
          mercadoPagoStatus: paymentResult.status,
          pixQrCode: paymentResult.pixQrCode,
          pixQrCodeBase64: paymentResult.pixQrCodeBase64,
          pixCopyPaste: paymentResult.pixCopyPaste,
          boletoUrl: paymentResult.boletoUrl,
          boletoBarcode: paymentResult.boletoBarcode,
        }
      );

      // Retorna os dados do pedido e pagamento
      res.json({
        success: true,
        order: {
          id: order.id,
          total: order.total,
          paymentMethod: order.paymentMethod,
        },
        payment: {
          id: paymentResult.paymentId,
          status: paymentResult.status,
          // Dados PIX
          pixQrCode: paymentResult.pixQrCode,
          pixQrCodeBase64: paymentResult.pixQrCodeBase64,
          pixCopyPaste: paymentResult.pixCopyPaste,
          // Dados Boleto
          boletoUrl: paymentResult.boletoUrl,
          boletoBarcode: paymentResult.boletoBarcode,
          // URL de aprovação (Checkout Pro)
          approvalUrl: paymentResult.approvalUrl,
        },
      });

    } catch (error: any) {
      console.error('Erro ao processar checkout:', error);
      res.status(400).json({
        success: false,
        error: error.message || 'Erro ao processar pagamento',
      });
    }
  });

  // ============================================
  // CONSULTAR STATUS DO PEDIDO
  // ============================================
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      
      if (!order) {
        return res.status(404).json({
          success: false,
          error: 'Pedido não encontrado',
        });
      }

      res.json({
        success: true,
        order: {
          ...order,
          items: JSON.parse(order.items),
        },
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  // ============================================
  // LISTAR PEDIDOS POR EMAIL
  // ============================================
  app.get("/api/orders/email/:email", async (req, res) => {
    try {
      const orders = await storage.getOrdersByEmail(req.params.email);
      
      res.json({
        success: true,
        orders: orders.map(order => ({
          ...order,
          items: JSON.parse(order.items),
        })),
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  // ============================================
  // WEBHOOK DO MERCADO PAGO
  // ============================================
  // O Mercado Pago envia notificações aqui quando o status do pagamento muda
  app.post("/api/webhooks/mercadopago", async (req, res) => {
    try {
      const { type, data } = req.body;

      console.log('📩 Webhook recebido do Mercado Pago:', { type, data });

      // Verifica se é uma notificação de pagamento
      if (type === 'payment') {
        const paymentId = data.id;
        
        // Busca o status atualizado do pagamento
        const paymentStatus = await getPaymentStatus(paymentId);
        
        if (paymentStatus.success && paymentStatus.data) {
          // Busca o pedido pela referência externa (orderId)
          const orderId = paymentStatus.data.external_reference;
          
          if (orderId) {
            // Atualiza o status do pedido
            await storage.updateOrderPaymentStatus(
              orderId,
              paymentStatus.status || 'pending',
              {
                mercadoPagoStatus: paymentStatus.status,
              }
            );
            
            console.log(`✅ Pedido ${orderId} atualizado para status: ${paymentStatus.status}`);
          }
        }
      }

      // Sempre retorna 200 para o Mercado Pago
      res.status(200).send('OK');
    } catch (error: any) {
      console.error('❌ Erro ao processar webhook:', error);
      res.status(200).send('OK'); // Ainda retorna 200 para não ficar reenviando
    }
  });

  // ============================================
  // ROTAS DE RETORNO DO CHECKOUT PRO
  // ============================================
  app.get("/payment/success", (req, res) => {
    res.redirect(`/?payment=success&order=${req.query.external_reference}`);
  });

  app.get("/payment/failure", (req, res) => {
    res.redirect(`/?payment=failure`);
  });

  app.get("/payment/pending", (req, res) => {
    res.redirect(`/?payment=pending&order=${req.query.external_reference}`);
  });

  return httpServer;
}
