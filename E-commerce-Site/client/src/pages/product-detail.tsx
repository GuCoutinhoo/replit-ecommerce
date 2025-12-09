import { Layout } from "@/components/layout";
import { PRODUCTS, PRODUCTS as RELATED_PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { useRoute } from "wouter";
import { Star, Truck, Shield, ArrowLeft, Heart, Share2, Ruler } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useState } from "react";
import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Padrão");
  
  const id = params?.id ? parseInt(params.id) : 0;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
          <Link href="/catalog">
            <Button>Voltar para o Catálogo</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Link href="/catalog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para Loja
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-secondary rounded-lg overflow-hidden border">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[product.image, product.image, product.image, product.image].map((img, i) => (
                <div key={i} className="aspect-square bg-secondary rounded-md overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                  <img src={img} alt="" className="w-full h-full object-cover opacity-80 hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-2">
               <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{product.category}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="h-5 w-5 fill-current" />
                <span className="text-foreground font-bold ml-1">{product.rating}</span>
              </div>
              <span className="text-muted-foreground text-sm">({product.reviews} avaliações)</span>
            </div>

            <div className="mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-bold text-primary">R$ {product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <span className="text-xl text-muted-foreground line-through mb-1">R$ {product.oldPrice.toFixed(2)}</span>
                )}
                {discount > 0 && (
                  <span className="bg-accent/10 text-accent font-bold px-2 py-1 rounded text-sm mb-2">-{discount}% OFF</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Em até 10x de R$ {(product.price / 10).toFixed(2)} sem juros
              </p>
            </div>

            <Separator className="my-6" />

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold">Tamanho</label>
                  <button className="text-xs text-muted-foreground underline flex items-center gap-1">
                    <Ruler className="h-3 w-3" /> Guia de Medidas
                  </button>
                </div>
                <ToggleGroup type="single" value={selectedSize} onValueChange={(val) => val && setSelectedSize(val)} className="justify-start">
                  {["PP", "P", "M", "G", "GG"].map((size) => (
                    <ToggleGroupItem key={size} value={size} className="h-10 w-10 border border-input data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
                      {size}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>

              <div>
                <label className="text-sm font-bold block mb-2">Cor</label>
                <div className="flex gap-2">
                  {["#000000", "#ffffff", "#1e3a8a", "#059669"].map((color, i) => (
                    <button 
                      key={i}
                      onClick={() => setSelectedColor(color === "#000000" ? "Preto" : color === "#ffffff" ? "Branco" : color === "#1e3a8a" ? "Azul" : "Verde")}
                      className={`w-8 h-8 rounded-full border-2 ${selectedColor === (color === "#000000" ? "Preto" : color === "#ffffff" ? "Branco" : color === "#1e3a8a" ? "Azul" : "Verde") ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-transparent ring-1 ring-gray-200'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="flex-1 h-14 text-lg font-bold rounded-full"
                  onClick={() => addToCart(product, 1, selectedSize, selectedColor)}
                >
                  ADICIONAR AO CARRINHO
                </Button>
                <Button size="icon" variant="outline" className="h-14 w-14 rounded-full border-2">
                  <Heart className="h-6 w-6" />
                </Button>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-sm text-muted-foreground p-4 bg-secondary/30 rounded-lg border border-border/50">
                <Truck className="h-5 w-5 text-primary" />
                <span>Frete grátis para compras acima de R$ 299,00</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground p-4 bg-secondary/30 rounded-lg border border-border/50">
                <Shield className="h-5 w-5 text-primary" />
                <span>Garantia de 30 dias para defeitos de fabricação</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs for Description/Reviews */}
        <div className="mb-20">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent gap-8">
              <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-base font-bold text-muted-foreground data-[state=active]:text-primary">
                Descrição do Produto
              </TabsTrigger>
              <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-base font-bold text-muted-foreground data-[state=active]:text-primary">
                Especificações
              </TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 py-4 text-base font-bold text-muted-foreground data-[state=active]:text-primary">
                Avaliações ({product.reviews})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="pt-8">
              <div className="prose max-w-none text-muted-foreground leading-relaxed">
                <p className="mb-4">{product.description}</p>
                <p>
                  Desenvolvida com materiais de alta performance, esta peça une o design contemporâneo à durabilidade que você precisa para o dia a dia. 
                  O corte foi pensado para proporcionar liberdade de movimento sem perder a elegância. Ideal para compor looks casuais ou mais elaborados.
                </p>
                <h4 className="font-bold text-primary mt-6 mb-2">Destaques:</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Tecido premium com toque macio</li>
                  <li>Costuras reforçadas para maior durabilidade</li>
                  <li>Modelagem exclusiva Marmot</li>
                  <li>Não desbota após lavagens</li>
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="specs" className="pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Material</span>
                  <span className="text-muted-foreground">100% Algodão Premium</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Modelagem</span>
                  <span className="text-muted-foreground">Regular Fit</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Origem</span>
                  <span className="text-muted-foreground">Nacional</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Coleção</span>
                  <span className="text-muted-foreground">Outono/Inverno 2025</span>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="pt-8">
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border-b pb-6 last:border-0">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex text-yellow-400">
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                      </div>
                      <span className="font-bold text-sm">Excelente produto!</span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-2">
                      "A qualidade superou minhas expectativas. O tecido é muito confortável e o caimento ficou perfeito."
                    </p>
                    <p className="text-xs text-muted-foreground opacity-70">Por Cliente Verificado em 10/10/2024</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-heading font-bold mb-8">Quem viu este produto também comprou</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {RELATED_PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
