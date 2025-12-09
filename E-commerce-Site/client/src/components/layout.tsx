import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Menu, Search, X, Heart, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { cartCount, items, removeFromCart, cartTotal, updateQuantity, isCartOpen, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground text-xs py-2 px-4 text-center tracking-wide font-medium">
        FRETE GRÁTIS PARA TODO O BRASIL EM COMPRAS ACIMA DE R$ 299
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 border-b border-border/40 ${
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-2" : "bg-background py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Mobile Menu Trigger */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] p-0">
              <div className="p-6 border-b">
                <h2 className="font-heading text-2xl font-bold text-primary">MARMOT</h2>
              </div>
              <div className="flex flex-col p-4 space-y-4">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-accent transition-colors">Home</Link>
                <Link href="/catalog" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-accent transition-colors">Produtos</Link>
                <Link href="/catalog?category=camisetas" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-accent transition-colors">Camisetas</Link>
                <Link href="/catalog?category=moletons" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-accent transition-colors">Moletons</Link>
                <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-accent transition-colors">Admin</Link>
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="text-2xl md:text-3xl font-heading font-black tracking-tight text-primary hover:opacity-90 transition-opacity">
            MARMOT<span className="text-accent">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors ${location === '/' ? 'text-accent' : ''}`}>Home</Link>
            <Link href="/catalog" className={`text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors ${location.includes('/catalog') ? 'text-accent' : ''}`}>Loja</Link>
            <Link href="/catalog?sort=new" className="text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors">Novidades</Link>
            <Link href="/about" className="text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors">Sobre</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="hidden md:flex relative w-48 lg:w-64">
              <Input placeholder="Buscar..." className="h-9 pl-3 pr-8 rounded-full bg-secondary border-none text-xs focus-visible:ring-1 focus-visible:ring-primary" />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>

            <Link href="/admin">
              <Button variant="ghost" size="icon" className="hidden md:flex hover:bg-secondary rounded-full">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:bg-secondary rounded-full">
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-background">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:w-[400px] flex flex-col p-0">
                <SheetHeader className="p-6 border-b">
                  <SheetTitle className="font-heading text-xl">Seu Carrinho</SheetTitle>
                  <SheetDescription>
                    {cartCount === 0 ? "Seu carrinho está vazio." : `${cartCount} itens selecionados.`}
                  </SheetDescription>
                </SheetHeader>
                
                <ScrollArea className="flex-1 px-6">
                  <div className="py-6 space-y-6">
                    {items.length === 0 ? (
                      <div className="text-center py-10 text-muted-foreground">
                        <ShoppingCart className="h-16 w-16 mx-auto mb-4 opacity-20" />
                        <p>Comece a comprar para ver seus itens aqui.</p>
                        <Button className="mt-4 w-full" onClick={() => setIsCartOpen(false)}>
                          Ver Produtos
                        </Button>
                      </div>
                    ) : (
                      items.map((item) => (
                        <div key={item.product.id} className="flex gap-4">
                          <div className="h-20 w-20 rounded-md overflow-hidden bg-secondary flex-shrink-0">
                            <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-semibold text-sm line-clamp-1">{item.product.name}</h4>
                              <p className="text-xs text-muted-foreground">Tam: {item.size} | Cor: {item.color}</p>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-2 border rounded-full px-2 py-0.5">
                                <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="text-xs px-1">-</button>
                                <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="text-xs px-1">+</button>
                              </div>
                              <p className="font-bold text-sm">R$ {(item.product.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                          <button onClick={() => removeFromCart(item.product.id)} className="text-muted-foreground hover:text-destructive h-fit">
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>

                <div className="p-6 border-t bg-secondary/20 space-y-4">
                  <div className="flex items-center justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>R$ {cartTotal.toFixed(2)}</span>
                  </div>
                  <Link href="/checkout" onClick={() => setIsCartOpen(false)}>
                    <Button className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90" disabled={items.length === 0}>
                      FINALIZAR COMPRA
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-heading font-black tracking-tight">MARMOT<span className="text-accent">.</span></h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                Moda que veste seu estilo. Qualidade, conforto e design para quem exige o melhor.
              </p>
              <div className="flex gap-4 pt-2">
                <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
                <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors cursor-pointer">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Navegação</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/70">
                <li><Link href="/" className="hover:text-white transition-colors">Início</Link></li>
                <li><Link href="/catalog" className="hover:text-white transition-colors">Catálogo Completo</Link></li>
                <li><Link href="/catalog?category=lancamentos" className="hover:text-white transition-colors">Lançamentos</Link></li>
                <li><Link href="/catalog?category=promocoes" className="hover:text-white transition-colors">Promoções</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Suporte</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/70">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trocas e Devoluções</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Rastrear Pedido</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Contato</h4>
              <ul className="space-y-4 text-sm text-primary-foreground/70">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-accent" />
                  <span>(11) 99999-9999</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-accent" />
                  <span>contato@marmot.com.br</span>
                </li>
                <li className="pt-4">
                  <p className="font-bold text-white mb-2">Formas de Pagamento</p>
                  <div className="flex gap-2 opacity-70">
                     <div className="w-10 h-6 bg-white rounded"></div>
                     <div className="w-10 h-6 bg-white rounded"></div>
                     <div className="w-10 h-6 bg-white rounded"></div>
                     <div className="w-10 h-6 bg-white rounded"></div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="bg-primary-foreground/10 mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/50">
            <p>&copy; 2025 Marmot Confecções. Todos os direitos reservados.</p>
            <p className="mt-2 md:mt-0">Desenvolvido com Replit Design</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
