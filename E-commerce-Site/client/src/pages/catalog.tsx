import { Layout } from "@/components/layout";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState, useMemo } from "react";
import { useLocation } from "wouter";

export default function Catalog() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const categoryParam = searchParams.get("category");

  const [selectedCategories, setSelectedCategories] = useState<string[]>(categoryParam ? [categoryParam] : []);
  const [priceRange, setPriceRange] = useState([0, 500]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesCategory && matchesPrice;
    });
  }, [selectedCategories, priceRange]);

  const toggleCategory = (catId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  return (
    <Layout>
      <div className="bg-secondary/30 py-8 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-heading font-bold text-primary">Catálogo de Produtos</h1>
          <p className="text-muted-foreground mt-2">Explore nossa coleção completa e encontre seu estilo.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-20">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 space-y-8 flex-shrink-0">
            <div className="bg-card border rounded-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Filtros</h3>
                <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground" onClick={() => { setSelectedCategories([]); setPriceRange([0, 500]); }}>
                  Limpar
                </Button>
              </div>

              <Accordion type="multiple" defaultValue={["categories", "price"]} className="w-full">
                <AccordionItem value="categories">
                  <AccordionTrigger className="font-semibold text-sm">Categorias</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pt-2">
                      {CATEGORIES.map((cat) => (
                        <div key={cat.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={cat.id} 
                            checked={selectedCategories.includes(cat.id)}
                            onCheckedChange={() => toggleCategory(cat.id)}
                          />
                          <label
                            htmlFor={cat.id}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {cat.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="price">
                  <AccordionTrigger className="font-semibold text-sm">Faixa de Preço</AccordionTrigger>
                  <AccordionContent>
                    <div className="pt-4 px-1">
                      <Slider
                        defaultValue={[0, 500]}
                        max={1000}
                        step={10}
                        value={priceRange}
                        onValueChange={setPriceRange}
                        className="mb-4"
                      />
                      <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
                        <span>R$ {priceRange[0]}</span>
                        <span>R$ {priceRange[1]}</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                Mostrando <span className="font-bold text-foreground">{filteredProducts.length}</span> produtos
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Ordenar por:</span>
                <select className="text-sm bg-transparent border-none font-semibold focus:ring-0 cursor-pointer">
                  <option>Mais Relevantes</option>
                  <option>Menor Preço</option>
                  <option>Maior Preço</option>
                  <option>Mais Recentes</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-lg">
                <p className="text-lg font-medium text-muted-foreground mb-4">Nenhum produto encontrado com estes filtros.</p>
                <Button variant="outline" onClick={() => { setSelectedCategories([]); setPriceRange([0, 500]); }}>
                  Limpar Filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
