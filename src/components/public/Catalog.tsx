import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DEMO_PRODUCTS = [
  { id: 'demo-1', name: 'Alimento Premium Perros', description: 'Alimento balanceado de alta calidad para perros adultos.', price: 24.99, category: 'Perros', image: './products/dog-food.jpg', stock: 50 },
  { id: 'demo-2', name: 'Alimento Premium Gatos', description: 'Alimento super premium para gatos de todas las edades.', price: 19.99, category: 'Gatos', image: './products/cat-food.jpg', stock: 40 },
  { id: 'demo-3', name: 'Hueso de Goma', description: 'Juguete masticable de goma natural.', price: 8.99, category: 'Perros', image: './products/dog-toy.jpg', stock: 30 },
  { id: 'demo-4', name: 'Varita con Plumas', description: 'Juguete interactivo para gatos.', price: 5.99, category: 'Gatos', image: './products/cat-toy.jpg', stock: 60 },
  { id: 'demo-5', name: 'Cama Cozy', description: 'Cama redonda ultra suave para mascotas pequenas.', price: 34.99, category: 'Accesorios', image: './products/pet-bed.jpg', stock: 20 },
  { id: 'demo-6', name: 'Kit de Aseo', description: 'Set de cepillo y shampoo para mascotas.', price: 15.99, category: 'Aseo', image: './products/grooming-kit.jpg', stock: 25 },
  { id: 'demo-7', name: 'Pecera Completa', description: 'Pecera con filtro e iluminacion LED.', price: 89.99, category: 'Peces', image: './products/fish-tank.jpg', stock: 10 },
  { id: 'demo-8', name: 'Jaula para Aves', description: 'Jaula espaciosa de metal.', price: 45.99, category: 'Aves', image: './products/bird-cage.jpg', stock: 15 },
  { id: 'demo-9', name: 'Collar y Correa', description: 'Collar ajustable con correa resistente.', price: 12.99, category: 'Accesorios', image: './products/leash-collar.jpg', stock: 35 },
  { id: 'demo-10', name: 'Alimento Peces', description: 'Escamas nutritivas para peces tropicales.', price: 6.99, category: 'Peces', image: './products/fish-food.jpg', stock: 45 },
];

const CATEGORIES = ['Todos', 'Perros', 'Gatos', 'Peces', 'Aves', 'Accesorios', 'Aseo'];

export function Catalog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todos');

  const filtered = DEMO_PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'Todos' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Catálogo de Productos</h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Buscar productos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <SlidersHorizontal className="h-5 w-5 text-gray-500 mt-2" />
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={category === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategory(cat)}
                className={category === cat ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
