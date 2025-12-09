import { Layout } from "@/components/layout";
import { PRODUCTS, CATEGORIES, TESTIMONIALS, HERO_IMAGES } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Truck, RefreshCw, ShieldCheck, CreditCard } from "lucide-react";
import { Link } from "wouter";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

export default function Home() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[800px] overflow-hidden bg-gray-900 text-white">
        <div className="embla h-full" ref={emblaRef}>
          <div className="flex h-full">
            {HERO_IMAGES.map((src, index) => (
              <div key={index} className="flex-[0_0_100%] min-w-0 relative h-full">
                <img src={src} className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="relative h-full container mx-auto px-4 flex flex-col justify-center items-start z-10">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                  >
                    <span className="text-accent font-bold tracking-widest uppercase mb-4 block">Nova Coleção 2025</span>
                    <h1 className="text-5xl md:text-7xl font-heading font-black mb-6 leading-tight">
                      MODA QUE VESTE <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">SEU ESTILO</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg leading-relaxed">
                      Descubra peças exclusivas que combinam conforto, qualidade premium e as últimas tendências do design urbano.
                    </p>
                    <div className="flex gap-4">
                      <Link href="/catalog">
                        <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold px-8 h-14 rounded-full text-base">
                          VER PRODUTOS
                        </Button>
                      </Link>
                      <Link href="/catalog?category=promocoes">
                        <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 font-bold px-8 h-14 rounded-full text-base">
                          OFERTAS
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-primary text-primary-foreground py-12 border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: "Frete Grátis", desc: "Para compras acima de R$ 299" },
              { icon: RefreshCw, title: "Troca Fácil", desc: "30 dias para trocas grátis" },
              { icon: ShieldCheck, title: "Compra Segura", desc: "Seus dados 100% protegidos" },
              { icon: CreditCard, title: "Parcelamento", desc: "Até 10x sem juros no cartão" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <item.icon className="h-10 w-10 text-accent" />
                <div>
                  <h4 className="font-bold text-lg">{item.title}</h4>
                  <p className="text-sm opacity-70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-accent font-bold uppercase tracking-wider text-sm">Categorias</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-2 text-primary">Explore por Estilo</h2>
            </div>
            <Link href="/catalog">
              <Button variant="link" className="text-primary font-bold group">
                Ver tudo <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link key={cat.id} href={`/catalog?category=${cat.id}`} className="group relative h-64 rounded-lg overflow-hidden block">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold font-heading">{cat.name}</h3>
                  <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300 block mt-2">
                    Ver Coleção
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-primary">Os Mais Desejados</h2>
            <p className="text-muted-foreground text-lg">
              As peças favoritas dos nossos clientes, selecionadas especialmente para você renovar seu guarda-roupa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/catalog">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-bold rounded-full px-8">
                CARREGAR MAIS PRODUTOS
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-white">
            <span className="bg-accent text-white px-3 py-1 rounded-sm font-bold text-xs uppercase tracking-wider mb-6 inline-block">
              Oferta Limitada
            </span>
            <h2 className="text-4xl md:text-6xl font-heading font-black mb-6 leading-none">
              WINTER SALE <br />
              ATÉ <span className="text-accent">50% OFF</span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-md">
              Aproveite descontos imperdíveis na nossa coleção de inverno. Peças selecionadas com qualidade premium.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold rounded-full">
                COMPRAR AGORA
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md">
             {/* Abstract composition or product showcase */}
             <div className="relative aspect-square">
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl transform translate-x-10 translate-y-10"></div>
                <img src={HERO_IMAGES[0]} alt="Promo" className="relative z-10 rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 w-full h-full object-cover border-4 border-white/10" />
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-16 text-primary">O que dizem nossos clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-card p-8 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover border-2 border-accent" />
                  <div>
                    <h4 className="font-bold text-primary">{t.name}</h4>
                    <p className="text-xs text-muted-foreground uppercase">{t.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic leading-relaxed">"{t.content}"</p>
                <div className="flex gap-1 mt-4 text-yellow-400">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-2xl p-8 md:p-16 text-center text-white relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
             <div className="relative z-10 max-w-2xl mx-auto">
               <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Fique por dentro das novidades</h2>
               <p className="text-gray-300 mb-8">Cadastre-se na nossa newsletter e receba 10% de desconto na sua primeira compra, além de ofertas exclusivas.</p>
               <div className="flex flex-col sm:flex-row gap-4">
                 <input 
                   type="email" 
                   placeholder="Seu melhor e-mail" 
                   className="flex-1 h-12 px-6 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
                 />
                 <Button size="lg" className="bg-accent text-white hover:bg-accent/90 font-bold rounded-full px-8 h-12">
                   INSCREVER-SE
                 </Button>
               </div>
             </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
