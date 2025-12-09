import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";
import { Check, CreditCard, Truck, MapPin, Shield } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(step + 1);
      window.scrollTo(0, 0);
    }, 800);
  };

  const handleFinish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      clearCart();
      setStep(4);
      window.scrollTo(0, 0);
      toast({
        title: "Pedido realizado com sucesso!",
        description: "Você receberá os detalhes por e-mail.",
      });
    }, 1500);
  };

  if (items.length === 0 && step !== 4) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Seu carrinho está vazio</h2>
          <Link href="/catalog">
            <Button>Voltar para a Loja</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-secondary/30 py-8 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-heading font-bold text-primary">Finalizar Compra</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-20">
        {/* Steps Indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center w-full max-w-2xl">
            {[
              { num: 1, label: "Identificação" },
              { num: 2, label: "Entrega" },
              { num: 3, label: "Pagamento" },
              { num: 4, label: "Conclusão" }
            ].map((s, i) => (
              <div key={s.num} className="flex-1 relative flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors duration-300 z-10 ${step >= s.num ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {step > s.num ? <Check className="h-5 w-5" /> : s.num}
                </div>
                <span className={`text-xs uppercase font-bold ${step >= s.num ? 'text-primary' : 'text-gray-400'}`}>{s.label}</span>
                {i < 3 && (
                  <div className={`absolute top-5 left-1/2 w-full h-[2px] -z-0 ${step > s.num ? 'bg-primary' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {step === 4 ? (
          <div className="max-w-md mx-auto text-center py-10">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-primary">Pedido Confirmado!</h2>
            <p className="text-muted-foreground mb-8">
              Obrigado pela sua compra. O número do seu pedido é <span className="font-bold text-foreground">#98234-XJ</span>.
              Enviamos um e-mail com os detalhes da entrega.
            </p>
            <div className="space-y-4">
              <Link href="/">
                <Button className="w-full h-12 rounded-full font-bold">VOLTAR PARA A LOJA</Button>
              </Link>
              <Link href="/account">
                <Button variant="outline" className="w-full h-12 rounded-full font-bold">ACOMPANHAR PEDIDO</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Steps */}
            <div className="lg:col-span-2 space-y-8">
              {step === 1 && (
                <div className="bg-card border rounded-lg p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <span className="text-primary">1.</span> Dados Pessoais
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cpf">CPF</Label>
                      <Input id="cpf" placeholder="000.000.000-00" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome Completo</Label>
                      <Input id="name" placeholder="Ex: João Silva" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone / WhatsApp</Label>
                      <Input id="phone" placeholder="(11) 99999-9999" />
                    </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                    <Button onClick={handleNext} disabled={loading} className="w-full md:w-auto h-12 px-8 font-bold">
                      {loading ? "Processando..." : "CONTINUAR PARA ENTREGA"}
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="bg-card border rounded-lg p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <span className="text-primary">2.</span> Endereço de Entrega
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="cep">CEP</Label>
                      <div className="flex gap-4">
                        <Input id="cep" placeholder="00000-000" className="max-w-[200px]" />
                        <Button variant="outline" type="button">Buscar</Button>
                      </div>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="address">Endereço</Label>
                      <Input id="address" placeholder="Rua, Avenida, etc" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="number">Número</Label>
                      <Input id="number" placeholder="123" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="complement">Complemento</Label>
                      <Input id="complement" placeholder="Apto, Bloco, etc" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="neighborhood">Bairro</Label>
                      <Input id="neighborhood" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">Cidade / UF</Label>
                      <Input id="city" placeholder="São Paulo - SP" />
                    </div>
                  </div>

                  <div className="mt-8 border rounded-md p-4 bg-secondary/20">
                    <Label className="mb-4 block">Opções de Entrega</Label>
                    <RadioGroup defaultValue="standard">
                      <div className="flex items-center justify-between space-x-2 border rounded-md p-4 bg-card mb-2 cursor-pointer hover:border-primary transition-colors">
                         <div className="flex items-center gap-3">
                           <RadioGroupItem value="standard" id="r1" />
                           <Label htmlFor="r1" className="cursor-pointer">
                             <div className="font-bold">Entrega Padrão</div>
                             <div className="text-xs text-muted-foreground">5 a 7 dias úteis</div>
                           </Label>
                         </div>
                         <span className="text-green-600 font-bold">Grátis</span>
                      </div>
                      <div className="flex items-center justify-between space-x-2 border rounded-md p-4 bg-card cursor-pointer hover:border-primary transition-colors">
                         <div className="flex items-center gap-3">
                           <RadioGroupItem value="express" id="r2" />
                           <Label htmlFor="r2" className="cursor-pointer">
                             <div className="font-bold">Entrega Expressa</div>
                             <div className="text-xs text-muted-foreground">1 a 2 dias úteis</div>
                           </Label>
                         </div>
                         <span className="font-bold">R$ 24,90</span>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(1)}>Voltar</Button>
                    <Button onClick={handleNext} disabled={loading} className="px-8 font-bold h-12">
                      {loading ? "Processando..." : "CONTINUAR PARA PAGAMENTO"}
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-card border rounded-lg p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <span className="text-primary">3.</span> Pagamento
                  </h3>
                  
                  <Tabs defaultValue="credit" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 mb-8">
                      <TabsTrigger value="credit">Cartão de Crédito</TabsTrigger>
                      <TabsTrigger value="pix">PIX</TabsTrigger>
                      <TabsTrigger value="boleto">Boleto</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="credit" className="space-y-6">
                      <div className="space-y-2">
                        <Label>Número do Cartão</Label>
                        <Input placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="space-y-2">
                        <Label>Nome no Cartão</Label>
                        <Input placeholder="Como está impresso no cartão" />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label>Validade</Label>
                          <Input placeholder="MM/AA" />
                        </div>
                        <div className="space-y-2">
                          <Label>CVV</Label>
                          <Input placeholder="123" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Parcelamento</Label>
                        <select className="w-full h-10 px-3 rounded-md border bg-background text-sm">
                          <option>1x de R$ {cartTotal.toFixed(2)} sem juros</option>
                          <option>2x de R$ {(cartTotal/2).toFixed(2)} sem juros</option>
                          <option>3x de R$ {(cartTotal/3).toFixed(2)} sem juros</option>
                        </select>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="pix" className="text-center py-8">
                      <div className="mb-4 text-primary">
                        <CreditCard className="h-16 w-16 mx-auto opacity-20" />
                      </div>
                      <p className="font-bold text-lg mb-2">Pague com PIX e ganhe 5% de desconto</p>
                      <p className="text-muted-foreground text-sm">
                        O código QR Code será gerado após a finalização do pedido.
                        Aprovação imediata.
                      </p>
                    </TabsContent>
                    
                    <TabsContent value="boleto" className="text-center py-8">
                      <div className="mb-4 text-primary">
                         <span className="text-4xl font-bold opacity-20">BARCODE</span>
                      </div>
                      <p className="font-bold text-lg mb-2">Boleto Bancário</p>
                      <p className="text-muted-foreground text-sm">
                        Vencimento em 3 dias úteis. O pedido será processado após a compensação bancária.
                      </p>
                    </TabsContent>
                  </Tabs>

                  <div className="mt-8 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(2)}>Voltar</Button>
                    <Button onClick={handleFinish} disabled={loading} className="px-8 font-bold h-12 bg-green-600 hover:bg-green-700">
                      {loading ? "Processando..." : "FINALIZAR PEDIDO"}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border rounded-lg p-6 sticky top-24 shadow-sm">
                <h3 className="font-bold text-lg mb-6">Resumo do Pedido</h3>
                
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="h-12 w-12 rounded bg-secondary flex-shrink-0 overflow-hidden">
                        <img src={item.product.image} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 text-sm">
                        <p className="font-medium line-clamp-1">{item.product.name}</p>
                        <p className="text-muted-foreground text-xs">Qtd: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-sm">R$ {(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <Separator className="mb-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>R$ {cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Frete</span>
                    <span className="text-green-600 font-medium">Grátis</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Desconto</span>
                    <span>R$ 0,00</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between items-end mb-6">
                  <span className="font-bold text-lg">Total</span>
                  <div className="text-right">
                    <span className="font-black text-2xl text-primary block">R$ {cartTotal.toFixed(2)}</span>
                    <span className="text-xs text-muted-foreground">ou 10x de R$ {(cartTotal/10).toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-secondary/30 rounded p-3 flex gap-3 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4 flex-shrink-0 text-primary" />
                  <p>Compra 100% segura. Seus dados estão protegidos.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
