import type { CreatePayment } from "@shared/schema";

const API_URL = "/api";

export async function createCheckout(data: CreatePayment) {
  const response = await fetch(`${API_URL}/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Erro ao processar pagamento");
  }

  return response.json();
}

export async function getOrder(orderId: string) {
  const response = await fetch(`${API_URL}/orders/${orderId}`);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Erro ao buscar pedido");
  }

  return response.json();
}

export async function getOrdersByEmail(email: string) {
  const response = await fetch(`${API_URL}/orders/email/${encodeURIComponent(email)}`);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Erro ao buscar pedidos");
  }

  return response.json();
}
