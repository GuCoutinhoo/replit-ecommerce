import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <Layout>
      <div className="bg-secondary/30 py-20 text-center">
        <h1 className="text-4xl font-heading font-black text-primary mb-4">Sobre a Marmot</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Tradição, qualidade e estilo desde 2010.
        </p>
      </div>
      
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800" 
              className="rounded-lg shadow-xl"
              alt="Nossa loja"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-primary">Nossa História</h2>
            <p className="text-muted-foreground leading-relaxed">
              A Marmot Confecções nasceu do sonho de criar uma marca que unisse a elegância da alfaiataria clássica com o conforto do vestuário moderno. 
              Começamos como uma pequena loja de bairro e hoje vestimos milhares de pessoas em todo o Brasil.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nossa missão é oferecer roupas que não apenas vistam o corpo, mas que expressem a personalidade de quem as usa, sempre com foco na durabilidade e no respeito ao meio ambiente.
            </p>
            <div className="pt-4">
               <Link href="/catalog">
                 <Button size="lg" className="rounded-full px-8 font-bold">CONHEÇA NOSSOS PRODUTOS</Button>
               </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
