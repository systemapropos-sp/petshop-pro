import { useState, useCallback } from 'react';
import type { InventoryMovement, Purchase, Supplier } from '@/types';

const DEMO_INVENTORY: InventoryMovement[] = [
  { id: 'inv1', product_id: 'demo-1', product_name: 'Alimento Premium Perros', type: 'in', quantity: 50, reason: 'Compra a proveedor', previous_stock: 0, new_stock: 50, date: '2025-01-15', user: 'Roberto Díaz' },
  { id: 'inv2', product_id: 'demo-1', product_name: 'Alimento Premium Perros', type: 'out', quantity: 5, reason: 'Venta', previous_stock: 50, new_stock: 45, date: '2025-01-20', user: 'Sofía Ramírez' },
  { id: 'inv3', product_id: 'demo-7', product_name: 'Pecera Completa 20L', type: 'in', quantity: 10, reason: 'Compra a proveedor', previous_stock: 0, new_stock: 10, date: '2025-01-18', user: 'Roberto Díaz' },
  { id: 'inv4', product_id: 'demo-5', product_name: 'Cama Cozy para Mascotas', type: 'out', quantity: 8, reason: 'Venta', previous_stock: 20, new_stock: 12, date: '2025-01-22', user: 'Sofía Ramírez' },
  { id: 'inv5', product_id: 'demo-3', product_name: 'Hueso de Goma Resistente', type: 'adjustment', quantity: -2, reason: 'Producto dañado', previous_stock: 30, new_stock: 28, date: '2025-01-25', user: 'Juan Pérez' },
];

const DEMO_PURCHASES: Purchase[] = [
  { id: 'p1', purchase_number: 'COMP-2025-001', supplier_name: 'Distribuidora Animalia', supplier_email: 'ventas@animalia.com', supplier_phone: '+52 555 666 7777', items: [{ product_id: 'demo-1', product_name: 'Alimento Premium Perros', quantity: 50, unit_cost: 15.00, total: 750.00 }, { product_id: 'demo-2', product_name: 'Alimento Premium Gatos', quantity: 40, unit_cost: 12.00, total: 480.00 }], subtotal: 1230.00, tax: 196.80, total: 1426.80, status: 'received', date: '2025-01-15', delivery_date: '2025-01-18', notes: '' },
  { id: 'p2', purchase_number: 'COMP-2025-002', supplier_name: 'Pet Supplies MX', supplier_email: 'contacto@petsmx.com', supplier_phone: '+52 555 888 9999', items: [{ product_id: 'demo-7', product_name: 'Pecera Completa 20L', quantity: 10, unit_cost: 55.00, total: 550.00 }], subtotal: 550.00, tax: 88.00, total: 638.00, status: 'pending', date: '2025-01-25', notes: 'Entrega estimada en 5 días' },
];

const DEMO_SUPPLIERS: Supplier[] = [
  { id: 's1', name: 'Distribuidora Animalia', email: 'ventas@animalia.com', phone: '+52 555 666 7777', address: 'Calle Industria 100, CDMX', tax_id: 'ANI123456789', category: 'Alimentos', status: 'active', total_purchases: 15, total_spent: 25000, notes: 'Principal proveedor de alimentos' },
  { id: 's2', name: 'Pet Supplies MX', email: 'contacto@petsmx.com', phone: '+52 555 888 9999', address: 'Av. Comercio 200, Guadalajara', tax_id: 'PSM987654321', category: 'Accesorios', status: 'active', total_purchases: 8, total_spent: 12000, notes: '' },
  { id: 's3', name: 'Importadora Acuática', email: 'info@acuatica.com', phone: '+52 555 333 4444', address: 'Blvd. Marino 300, Cancún', tax_id: 'ACU456789123', category: 'Peces', status: 'active', total_purchases: 5, total_spent: 8000, notes: 'Especializado en peceras' },
];

export function useInventory() {
  const [movements] = useState<InventoryMovement[]>(DEMO_INVENTORY);
  const [loading] = useState(false);
  return { movements, loading };
}

export function usePurchases() {
  const [purchases, setPurchases] = useState<Purchase[]>(DEMO_PURCHASES);
  const [suppliers] = useState<Supplier[]>(DEMO_SUPPLIERS);
  const [loading] = useState(false);

  const addPurchase = useCallback((purchase: Omit<Purchase, 'id' | 'purchase_number'>) => {
    const number = 'COMP-2025-' + String(purchases.length + 1).padStart(3, '0');
    const newPurchase = { ...purchase, id: 'p-' + Date.now(), purchase_number: number } as Purchase;
    setPurchases((prev) => [newPurchase, ...prev]);
    return newPurchase;
  }, [purchases.length]);

  const updatePurchaseStatus = useCallback((id: string, status: Purchase['status']) => {
    setPurchases((prev) => prev.map((p) => p.id === id ? { ...p, status } : p));
  }, []);

  return { purchases, suppliers, loading, addPurchase, updatePurchaseStatus };
}
