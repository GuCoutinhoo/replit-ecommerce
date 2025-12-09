import hero1 from "@assets/generated_images/fashion_models_in_urban_setting.png";
import hero2 from "@assets/generated_images/modern_clothing_store_interior.png";
import catTshirt from "@assets/generated_images/stack_of_premium_t-shirts.png";
import catHoodie from "@assets/generated_images/hoodies_on_rack.png";

export const CATEGORIES = [
  { id: "camisetas", name: "Camisetas", image: catTshirt },
  { id: "calcas", name: "Calças", image: "https://images.unsplash.com/photo-1542272617-08f0863200ed?auto=format&fit=crop&q=80&w=800" },
  { id: "moletons", name: "Moletons", image: catHoodie },
  { id: "conjuntos", name: "Conjuntos", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800" },
  { id: "acessorios", name: "Acessórios", image: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?auto=format&fit=crop&q=80&w=800" },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Camiseta Basic Premium",
    price: 89.90,
    oldPrice: 119.90,
    category: "camisetas",
    image: catTshirt,
    rating: 4.8,
    reviews: 124,
    new: true,
    description: "Algodão egípcio de alta qualidade, corte moderno e durabilidade excepcional."
  },
  {
    id: 2,
    name: "Moletom Oversized Urban",
    price: 249.90,
    category: "moletons",
    image: catHoodie,
    rating: 4.9,
    reviews: 89,
    bestseller: true,
    description: "Conforto extremo para os dias frios, com estilo urbano e despojado."
  },
  {
    id: 3,
    name: "Calça Jeans Slim Fit",
    price: 199.90,
    oldPrice: 229.90,
    category: "calcas",
    image: "https://images.unsplash.com/photo-1542272617-08f0863200ed?auto=format&fit=crop&q=80&w=800",
    rating: 4.5,
    reviews: 56,
    description: "Jeans com elastano que se adapta ao corpo, lavagem moderna."
  },
  {
    id: 4,
    name: "Jaqueta Bomber Clássica",
    price: 329.90,
    category: "conjuntos",
    image: hero1,
    rating: 4.7,
    reviews: 34,
    new: true,
    description: "Estilo atemporal, perfeita para compor looks casuais e elegantes."
  },
  {
    id: 5,
    name: "Boné Trucker Minimal",
    price: 79.90,
    category: "acessorios",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    reviews: 42,
    description: "Design limpo e estruturado, ideal para o dia a dia."
  },
  {
    id: 6,
    name: "Camiseta Estampada Art",
    price: 99.90,
    category: "camisetas",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
    rating: 4.4,
    reviews: 28,
    description: "Estampa exclusiva criada por artistas parceiros."
  },
  {
    id: 7,
    name: "Relógio Minimalista Silver",
    price: 459.90,
    oldPrice: 599.90,
    category: "acessorios",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    reviews: 15,
    description: "Elegância e precisão em um acessório indispensável."
  },
  {
    id: 8,
    name: "Conjunto Moletom Tech",
    price: 399.90,
    category: "conjuntos",
    image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    reviews: 67,
    bestseller: true,
    description: "Tecnologia que mantém a temperatura corporal, ideal para treinos ou lazer."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Carlos Eduardo",
    role: "Cliente VIP",
    content: "A qualidade das roupas da Marmot é impressionante. O caimento é perfeito e a entrega foi super rápida.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    name: "Fernanda Lima",
    role: "Designer",
    content: "Adorei a curadoria das peças. Tudo muito moderno e com um preço justo. Virei cliente fiel!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 3,
    name: "Ricardo Souza",
    role: "Empresário",
    content: "O atendimento é excelente e as roupas duram muito. Recomendo para quem busca estilo e durabilidade.",
    avatar: "https://randomuser.me/api/portraits/men/85.jpg"
  }
];

export const HERO_IMAGES = [hero1, hero2];
