import { MercadoPagoConfig, Payment, Preference } from 'mercadopago';
import type { CreatePayment } from '@shared/schema';

// ============================================
// 🔑 CONFIGURAÇÃO DO ACCESS TOKEN
// ============================================
// COLOQUE SEU ACCESS TOKEN DO MERCADO PAGO AQUI:
// Você pode obter em: https://www.mercadopago.com.br/developers/panel/credentials
const MERCADO_PAGO_ACCESS_TOKEN = process.env.MERCADO_PAGO_ACCESS_TOKEN || '';

if (!MERCADO_PAGO_ACCESS_TOKEN) {
  console.warn('⚠️  MERCADO_PAGO_ACCESS_TOKEN não configurado! Configure a variável de ambiente.');
}

// Inicializa o cliente do Mercado Pago
const client = new MercadoPagoConfig({ 
  accessToken: MERCADO_PAGO_ACCESS_TOKEN,
  options: { timeout: 5000 }
});

const payment = new Payment(client);
const preference = new Preference(client);

// ============================================
// TIPOS
// ============================================
interface PaymentResult {
  success: boolean;
  orderId?: string;
  paymentId?: string;
  status?: string;
  
  // Dados PIX
  pixQrCode?: string;
  pixQrCodeBase64?: string;
  pixCopyPaste?: string;
  
  // Dados Boleto
  boletoUrl?: string;
  boletoBarcode?: string;
  
  // Dados Cartão
  approvalUrl?: string;
  
  error?: string;
}

// ============================================
// FUNÇÕES DE PAGAMENTO
// ============================================

/**
 * Cria um pagamento PIX
 */
export async function createPixPayment(data: CreatePayment, orderId: string): Promise<PaymentResult> {
  try {
    const total = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const paymentData = {
      transaction_amount: Number(total.toFixed(2)),
      description: `Pedido #${orderId} - Marmot Confecções`,
      payment_method_id: 'pix',
      payer: {
        email: data.customerEmail,
        first_name: data.customerName.split(' ')[0],
        last_name: data.customerName.split(' ').slice(1).join(' ') || data.customerName.split(' ')[0],
        identification: {
          type: 'CPF',
          number: data.customerCpf.replace(/\D/g, ''),
        },
      },
    };

    const response = await payment.create({ body: paymentData });

    return {
      success: true,
      orderId,
      paymentId: String(response.id),
      status: response.status || 'pending',
      pixQrCode: response.point_of_interaction?.transaction_data?.qr_code || '',
      pixQrCodeBase64: response.point_of_interaction?.transaction_data?.qr_code_base64 || '',
      pixCopyPaste: response.point_of_interaction?.transaction_data?.qr_code || '',
    };
  } catch (error: any) {
    console.error('Erro ao criar pagamento PIX:', error);
    return {
      success: false,
      error: error.message || 'Erro ao processar pagamento PIX',
    };
  }
}

/**
 * Cria um pagamento com Boleto
 */
export async function createBoletoPayment(data: CreatePayment, orderId: string): Promise<PaymentResult> {
  try {
    const total = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const paymentData = {
      transaction_amount: Number(total.toFixed(2)),
      description: `Pedido #${orderId} - Marmot Confecções`,
      payment_method_id: 'bolbradesco', // ou outro banco
      payer: {
        email: data.customerEmail,
        first_name: data.customerName.split(' ')[0],
        last_name: data.customerName.split(' ').slice(1).join(' ') || data.customerName.split(' ')[0],
        identification: {
          type: 'CPF',
          number: data.customerCpf.replace(/\D/g, ''),
        },
      },
    };

    const response = await payment.create({ body: paymentData });

    return {
      success: true,
      orderId,
      paymentId: String(response.id),
      status: response.status || 'pending',
      boletoUrl: response.transaction_details?.external_resource_url || '',
      boletoBarcode: (response as any).barcode?.content || '',
    };
  } catch (error: any) {
    console.error('Erro ao criar pagamento com Boleto:', error);
    return {
      success: false,
      error: error.message || 'Erro ao processar boleto',
    };
  }
}

/**
 * Cria um pagamento com Cartão de Crédito
 */
export async function createCardPayment(data: CreatePayment, orderId: string): Promise<PaymentResult> {
  try {
    const total = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // NOTA: Para cartão de crédito, você precisa tokenizar o cartão no frontend
    // usando o Mercado Pago SDK JavaScript antes de enviar para o backend
    // Este é apenas um exemplo simplificado
    
    const paymentData = {
      transaction_amount: Number(total.toFixed(2)),
      description: `Pedido #${orderId} - Marmot Confecções`,
      payment_method_id: 'visa', // será determinado pelo token
      installments: data.installments || 1,
      payer: {
        email: data.customerEmail,
        identification: {
          type: 'CPF',
          number: data.customerCpf.replace(/\D/g, ''),
        },
      },
      // token: 'CARD_TOKEN_AQUI', // Token gerado no frontend
    };

    // const response = await payment.create({ body: paymentData });

    // Por enquanto, retorna um exemplo de sucesso
    return {
      success: true,
      orderId,
      paymentId: 'CARD_PAYMENT_ID',
      status: 'approved',
      approvalUrl: '',
    };
  } catch (error: any) {
    console.error('Erro ao criar pagamento com Cartão:', error);
    return {
      success: false,
      error: error.message || 'Erro ao processar pagamento com cartão',
    };
  }
}

/**
 * Cria uma preferência de pagamento (Checkout Pro)
 * Alternativa mais simples que redireciona para página do Mercado Pago
 */
export async function createCheckoutPreference(data: CreatePayment, orderId: string): Promise<PaymentResult> {
  try {
    const items = data.items.map(item => ({
      id: String(item.id),
      title: item.name,
      quantity: item.quantity,
      unit_price: Number(item.price.toFixed(2)),
      currency_id: 'BRL',
    }));

    const preferenceData = {
      items,
      payer: {
        name: data.customerName,
        email: data.customerEmail,
        identification: {
          type: 'CPF' as const,
          number: data.customerCpf.replace(/\D/g, ''),
        },
        address: {
          zip_code: data.cep.replace(/\D/g, ''),
          street_name: data.address,
          street_number: data.number,
        },
      },
      back_urls: {
        success: `${process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co` : 'http://localhost:5000'}/payment/success`,
        failure: `${process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co` : 'http://localhost:5000'}/payment/failure`,
        pending: `${process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co` : 'http://localhost:5000'}/payment/pending`,
      },
      auto_return: 'approved' as const,
      external_reference: orderId,
      notification_url: `${process.env.REPL_SLUG ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co` : 'http://localhost:5000'}/api/webhooks/mercadopago`,
    };

    const response = await preference.create({ body: preferenceData });

    return {
      success: true,
      orderId,
      paymentId: response.id,
      status: 'pending',
      approvalUrl: response.init_point || '', // URL para redirecionar o cliente
    };
  } catch (error: any) {
    console.error('Erro ao criar preferência de pagamento:', error);
    return {
      success: false,
      error: error.message || 'Erro ao criar checkout',
    };
  }
}

/**
 * Verifica o status de um pagamento
 */
export async function getPaymentStatus(paymentId: string) {
  try {
    const response = await payment.get({ id: paymentId });
    return {
      success: true,
      status: response.status,
      statusDetail: response.status_detail,
      data: response,
    };
  } catch (error: any) {
    console.error('Erro ao verificar status do pagamento:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

export { client };
