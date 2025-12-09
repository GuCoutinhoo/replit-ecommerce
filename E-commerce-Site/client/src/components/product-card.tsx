import { Link } from "wouter";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    oldPrice?: number;
    image: string;
    category: string;
    rating: number;
    new?: boolean;
    bestseller?: boolean;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-card rounded-md overflow-hidden border border-transparent hover:border-border/50 hover:shadow-lg transition-all duration-300">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.new && <Badge className="bg-primary text-white hover:bg-primary rounded-sm font-bold uppercase text-[10px] tracking-wider px-2 py-1">Novo</Badge>}
        {product.bestseller && <Badge className="bg-accent text-white hover:bg-accent rounded-sm font-bold uppercase text-[10px] tracking-wider px-2 py-1">Top Vendas</Badge>}
        {product.oldPrice && <Badge className="bg-destructive text-white hover:bg-destructive rounded-sm font-bold uppercase text-[10px] tracking-wider px-2 py-1">Sale</Badge>}
      </div>

      {/* Image Container */}
      <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button variant="secondary" size="sm" className="rounded-full gap-2 font-semibold">
            <Eye className="h-4 w-4" />
            Ver Detalhes
          </Button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{product.category}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">{product.rating}</span>
          </div>
        </div>

        <Link href={`/product/${product.id}`} className="block">
          <h3 className="font-heading font-bold text-base mb-2 line-clamp-1 group-hover:text-primary/80 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between mt-3">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-xs text-muted-foreground line-through">R$ {product.oldPrice.toFixed(2)}</span>
            )}
            <span className="font-bold text-lg text-primary">R$ {product.price.toFixed(2)}</span>
          </div>
          
          <Button 
            size="icon" 
            className="rounded-full bg-primary text-primary-foreground hover:bg-accent transition-colors shadow-md h-10 w-10 shrink-0"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
