import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Product } from '@/types';

const DEMO_PRODUCTS: Product[] = [
  {
    id: 'demo-1',
    name: 'Alimento Premium Perros',
    description: 'Alimento balanceado de alta calidad para perros adultos. Rico en proteínas y vitaminas.',
    price: 24.99,
    category: 'Perros',
    image: '/products/dog-food.jpg',
    stock: 50,
  },
  {
    id: 'demo-2',
    name: 'Alimento Premium Gatos',
    description: 'Alimento super premium para gatos de todas las edades. Sabor a pollo y salmón.',
    price: 19.99,
    category: 'Gatos',
    image: '/products/cat-food.jpg',
    stock: 40,
  },
  {
    id: 'demo-3',
    name: 'Hueso de Goma Resistente',
    description: 'Juguete masticable de goma natural, ideal para mantener los dientes limpios.',
    price: 8.99,
    category: 'Perros',
    image: '/products/dog-toy.jpg',
    stock: 30,
  },
  {
    id: 'demo-4',
    name: 'Varita con Plumas',
    description: 'Juguete interactivo para gatos con plumas coloridas y cascabel.',
    price: 5.99,
    category: 'Gatos',
    image: '/products/cat-toy.jpg',
    stock: 60,
  },
  {
    id: 'demo-5',
    name: 'Cama Cozy para Mascotas',
    description: 'Cama redonda ultra suave para perros y gatos pequeños. Lavable.',
    price: 34.99,
    category: 'Accesorios',
    image: '/products/pet-bed.jpg',
    stock: 20,
  },
  {
    id: 'demo-6',
    name: 'Kit de Aseo Completo',
    description: 'Set de cepillo, cortaúñas y shampoo para el cuidado de tu mascota.',
    price: 15.99,
    category: 'Aseo',
    image: '/products/grooming-kit.jpg',
    stock: 25,
  },
  {
    id: 'demo-7',
    name: 'Pecera Completa 20L',
    description: 'Pecera con filtro, iluminación LED, grava decorativa y plantas artificiales.',
    price: 89.99,
    category: 'Peces',
    image: '/products/fish-tank.jpg',
    stock: 10,
  },
  {
    id: 'demo-8',
    name: 'Jaula para Aves Elegant',
    description: 'Jaula espaciosa de metal con columpio, comederos y bandeja extraíble.',
    price: 45.99,
    category: 'Aves',
    image: '/products/bird-cage.jpg',
    stock: 15,
  },
  {
    id: 'demo-9',
    name: 'Collar y Correa Set',
    description: 'Collar ajustable con correa de nylon resistente. Color azul marino.',
    price: 12.99,
    category: 'Accesorios',
    image: '/products/leash-collar.jpg',
    stock: 35,
  },
  {
    id: 'demo-10',
    name: 'Alimento Tropical Peces',
    description: 'Escamas nutritivas para peces tropicales. Mejora los colores naturales.',
    price: 6.99,
    category: 'Peces',
    image: '/products/fish-food.jpg',
    stock: 45,
  },
];

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);
  const [loading, setLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      if (data && data.length > 0) {
        setProducts(data);
      }
    } catch {
      // Fallback to demo products already set
    } finally {
      setLoading(false);
    }
  }, []);

  const addProduct = useCallback(async (product: Omit<Product, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('products')
      .insert(product)
      .select()
      .single();
    
    if (error) throw error;
    setProducts((prev) => [data, ...prev]);
    return data;
  }, []);

  const updateProduct = useCallback(async (id: string, updates: Partial<Product>) => {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
    return data;
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}
