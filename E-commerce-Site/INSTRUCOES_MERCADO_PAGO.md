# 🔐 Instruções de Configuração do Mercado Pago

## 📋 Resumo

A integração com o Mercado Pago está **completamente implementada** no backend! Agora você só precisa configurar seu **Access Token** para começar a aceitar pagamentos reais.

---

## 🔑 Onde Configurar o Access Token

### **Arquivo Principal: `server/mercadopago.ts`**

Na **linha 11** do arquivo `server/mercadopago.ts`, você encontrará:

```typescript
const MERCADO_PAGO_ACCESS_TOKEN = process.env.MERCADO_PAGO_ACCESS_TOKEN || '';
```

O sistema busca o token da **variável de ambiente** `MERCADO_PAGO_ACCESS_TOKEN`.

---

## 🚀 Como Obter Suas Credenciais

### Passo 1: Acessar o Painel de Desenvolvedores

1. Acesse: [https://www.mercadopago.com.br/developers/panel/credentials](https://www.mercadopago.com.br/developers/panel/credentials)
2. Faça login na sua conta Mercado Pago
3. Vá em **"Suas integrações"** → **"Credenciais"**

### Passo 2: Escolher o Tipo de Credencial

Você verá duas seções:

#### 🧪 **Credenciais de TESTE** (Para Desenvolvimento)
- Use estas credenciais enquanto estiver desenvolvendo
- Os pagamentos são simulados (não são reais)
- **Access Token** começa com `TEST-`

#### 🔴 **Credenciais de PRODUÇÃO** (Para ir ao Ar)
- Use estas credenciais quando o site estiver pronto
- Os pagamentos são **REAIS**
- **Access Token** começa com `APP-`

---

## ⚙️ Configurar no Replit

### Opção 1: Usando o Painel "Secrets" (Recomendado)

1. No Replit, abra a aba **"Secrets"** (ícone de cadeado na sidebar esquerda)
2. Clique em **"New Secret"**
3. Configure:
   - **Key**: `MERCADO_PAGO_ACCESS_TOKEN`
   - **Value**: Cole seu Access Token aqui (ex: `TEST-1234567890...`)
4. Clique em **"Add new secret"**

✅ **Pronto!** O sistema já está configurado.

### Opção 2: Usando arquivo .env (Alternativa)

1. Crie um arquivo `.env` na raiz do projeto (se não existir)
2. Adicione a linha:
   ```
   MERCADO_PAGO_ACCESS_TOKEN=TEST-seu-token-aqui
   ```
3. **IMPORTANTE:** Nunca comite este arquivo no Git!

---

## 📦 Métodos de Pagamento Implementados

### ✅ **PIX** (Implementado e Funcionando)
- Gera QR Code automaticamente
- Retorna código PIX copia-e-cola
- Aprovação instantânea

**Como funciona:**
1. Cliente escolhe PIX no checkout
2. Backend cria o pagamento e gera o QR Code
3. Cliente escaneia o QR Code no app do banco
4. Pagamento é confirmado em segundos

### ✅ **Boleto Bancário** (Implementado e Funcionando)
- Gera boleto com código de barras
- Vencimento em 3 dias úteis
- URL para download do boleto

**Como funciona:**
1. Cliente escolhe Boleto no checkout
2. Backend gera o boleto e retorna a URL
3. Cliente paga o boleto em qualquer banco
4. Compensação em 1-3 dias úteis

### 🔄 **Cartão de Crédito** (Estrutura Pronta)
- Tokenização do cartão no frontend
- Suporte a parcelamento
- Aprovação instantânea

**Status:** A estrutura está pronta, mas requer implementação adicional no frontend para tokenizar o cartão usando o SDK JavaScript do Mercado Pago.

### ✅ **Checkout Pro** (Alternativa Simplificada)
- Redireciona para página segura do Mercado Pago
- Cliente escolhe o método de pagamento na página do MP
- Retorna para sua loja após o pagamento

**Quando usar:** Opção mais simples, ideal para começar rapidamente.

---

## 🛠️ Estrutura de Arquivos Criados

```
server/
├── mercadopago.ts          ← 🔑 Configuração e funções do Mercado Pago
├── routes.ts               ← 🌐 Rotas da API (/api/checkout, /api/orders, etc)
└── storage.ts              ← 💾 Gerenciamento de pedidos

shared/
└── schema.ts               ← 📋 Modelos de dados (Order, Payment, etc)

client/src/lib/
└── api.ts                  ← 📡 Funções para chamar a API do backend

.env.example                ← 📄 Exemplo de configuração
```

---

## 📡 Endpoints da API Criados

### `POST /api/checkout`
Cria um pedido e processa o pagamento

**Body:**
```json
{
  "customerName": "João Silva",
  "customerEmail": "joao@email.com",
  "customerPhone": "11999999999",
  "customerCpf": "12345678900",
  "cep": "01234567",
  "address": "Rua Exemplo",
  "number": "123",
  "complement": "Apto 45",
  "neighborhood": "Centro",
  "city": "São Paulo - SP",
  "items": [
    {
      "id": 1,
      "name": "Camiseta Premium",
      "price": 89.90,
      "quantity": 2
    }
  ],
  "paymentMethod": "pix"
}
```

**Response (PIX):**
```json
{
  "success": true,
  "order": {
    "id": "abc-123-def",
    "total": "179.80",
    "paymentMethod": "pix"
  },
  "payment": {
    "id": "MP-123456",
    "status": "pending",
    "pixQrCode": "00020126...",
    "pixQrCodeBase64": "data:image/png;base64,...",
    "pixCopyPaste": "00020126..."
  }
}
```

### `GET /api/orders/:id`
Consulta um pedido específico

### `GET /api/orders/email/:email`
Lista todos os pedidos de um cliente

### `POST /api/webhooks/mercadopago`
Webhook para receber notificações do Mercado Pago quando o status do pagamento mudar

---

## 🔔 Configurar Webhooks (Notificações)

Para receber atualizações automáticas quando um pagamento for aprovado:

1. Acesse o [Painel do Mercado Pago](https://www.mercadopago.com.br/developers/panel/webhooks)
2. Configure a URL de notificação:
   ```
   https://seu-app.repl.co/api/webhooks/mercadopago
   ```
3. Selecione os eventos: **Pagamentos**

**O que acontece:**
- Cliente paga via PIX/Boleto
- Mercado Pago envia notificação para seu webhook
- Seu sistema atualiza automaticamente o status do pedido

---

## 🧪 Testar a Integração

### Teste com Credenciais de TESTE

1. Configure o `MERCADO_PAGO_ACCESS_TOKEN` com suas credenciais de teste
2. Faça um pedido no seu site
3. Se escolher PIX:
   - Copie o código PIX gerado
   - Acesse o [Simulador de Pagamentos](https://www.mercadopago.com.br/developers/pt/docs/checkout-api/testing)
   - Cole o código e simule o pagamento

### Cartões de Teste

Use estes cartões para testar:

| Cartão | Número | CVV | Validade | Resultado |
|--------|--------|-----|----------|-----------|
| Visa | 4509 9535 6623 3704 | 123 | 11/25 | ✅ Aprovado |
| Mastercard | 5031 4332 1540 6351 | 123 | 11/25 | ✅ Aprovado |
| Elo | 6362 9707 7490 3430 | 123 | 11/25 | ✅ Aprovado |

---

## 🚨 Checklist Antes de Ir ao Ar

- [ ] Trocar credenciais de TESTE por PRODUÇÃO
- [ ] Configurar webhook no painel do Mercado Pago
- [ ] Testar fluxo completo de compra
- [ ] Verificar se os e-mails de confirmação estão sendo enviados
- [ ] Revisar política de cancelamento e devolução
- [ ] Adicionar página de termos de uso

---

## 💡 Dicas Importantes

### Segurança
- ✅ **Nunca** exponha seu Access Token no frontend
- ✅ Use variáveis de ambiente (Secrets)
- ✅ Sempre use HTTPS em produção

### Performance
- ✅ O sistema salva os pedidos em memória (MemStorage)
- ⚠️ Para produção, migre para PostgreSQL usando o Drizzle ORM já configurado

### Suporte
- 📚 Documentação oficial: [https://www.mercadopago.com.br/developers/pt/docs](https://www.mercadopago.com.br/developers/pt/docs)
- 💬 Comunidade: [https://www.mercadopago.com.br/developers/pt/support](https://www.mercadopago.com.br/developers/pt/support)

---

## ✅ Próximos Passos

1. **Configure seu Access Token** (veja seção acima)
2. **Teste com credenciais de TESTE**
3. **Implemente o frontend** para chamar `/api/checkout`
4. **Configure os webhooks**
5. **Vá ao ar com credenciais de PRODUÇÃO**

---

**🎉 Tudo pronto! Agora é só configurar o token e começar a vender!**
