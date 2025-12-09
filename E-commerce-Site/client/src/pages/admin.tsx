import { Layout } from "@/components/layout";
import { PRODUCTS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Users, ShoppingBag, Plus, Search, Edit, Trash2, TrendingUp, DollarSign } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Admin() {
  const [location, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  // Simple mock auth check
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center text-primary">Painel Administrativo</h1>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Senha de Acesso</label>
              <Input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite a senha..."
              />
            </div>
            <Button 
              className="w-full" 
              onClick={() => {
                if (password === "123456") setIsAuthenticated(true);
                else alert("Senha incorreta!");
              }}
            >
              Entrar
            </Button>
            <Button variant="link" className="w-full" onClick={() => setLocation("/")}>
              Voltar para a Loja
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white hidden md:flex flex-col fixed h-full">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-2xl font-heading font-black">MARMOT<span className="text-accent">.</span></h2>
          <span className="text-xs text-gray-400 uppercase tracking-widest">Admin Panel</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 hover:text-white">
            <TrendingUp className="mr-3 h-4 w-4" /> Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start bg-white/10 text-white">
            <Package className="mr-3 h-4 w-4" /> Produtos
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 hover:text-white">
            <ShoppingBag className="mr-3 h-4 w-4" /> Pedidos
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 hover:text-white">
            <Users className="mr-3 h-4 w-4" /> Clientes
          </Button>
        </nav>
        <div className="p-4 border-t border-white/10">
          <Button variant="destructive" className="w-full" onClick={() => setLocation("/")}>
            Sair e Voltar à Loja
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-gray-800">Gerenciar Produtos</h1>
            <p className="text-gray-500">Controle total sobre o catálogo da loja.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="bg-white px-4 py-2 rounded shadow-sm flex items-center gap-3">
               <div className="bg-green-100 p-2 rounded-full text-green-600">
                 <DollarSign className="h-4 w-4" />
               </div>
               <div>
                 <p className="text-xs text-gray-500">Vendas Hoje</p>
                 <p className="font-bold text-lg">R$ 1.240,00</p>
               </div>
             </div>
             <Button className="gap-2 bg-accent hover:bg-accent/90">
              <Plus className="h-4 w-4" /> Novo Produto
            </Button>
          </div>
        </header>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Buscar produto..." 
                className="pl-9" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Exportar</Button>
              <Button variant="outline" size="sm">Filtros</Button>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Imagem</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PRODUCTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="h-10 w-10 rounded bg-gray-100 overflow-hidden">
                      <img src={product.image} alt="" className="h-full w-full object-cover" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="capitalize">{product.category}</TableCell>
                  <TableCell>R$ {product.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">Ativo</Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium">124 unid.</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-primary">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
