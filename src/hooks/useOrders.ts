import { useState, useEffect, useCallback } from 'react';
import type { Order, OrderStatus } from '@/types';

const DEMO_ORDERS: Order[] = [
  {
    id: 'demo-order-1',
    order_number: 'ORD-DEMO01',
    customer_name: 'María García',
    customer_email: 'maria@email.com',
    customer_phone: '+52 555 123 4567',
    address: 'Av. Reforma 123, Ciudad de México',
    total: 54.97,
    status: 'pending',
    items: [
      { product_id: 'demo-1', product_name: 'Alimento Premium Perros', quantity: 1, unit_price: 24.99 },
      { product_id: 'demo-3', product_name: 'Hueso de Goma Resistente', quantity: 1, unit_price: 8.99 },
      { product_id: 'demo-5', product_name: 'Cama Cozy para Mascotas', quantity: 1, unit_price: 34.99 },
    ],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-order-2',
    order_number: 'ORD-DEMO02',
    customer_name: 'Carlos López',
    customer_email: 'carlos@email.com',
    customer_phone: '+52 555 987 6543',
    address: 'Calle Juárez 456, Guadalajara',
    total: 45.98,
    status: 'processing',
    items: [
      { product_id: 'demo-2', product_name: 'Alimento Premium Gatos', quantity: 2, unit_price: 19.99 },
      { product_id: 'demo-4', product_name: 'Varita con Plumas', quantity: 1, unit_price: 5.99 },
    ],
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString(),
  },
];

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>(DEMO_ORDERS);
  const [loading, setLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    setOrders(DEMO_ORDERS);
    setLoading(false);
  }, []);

  const getOrderByNumber = useCallback(async (orderNumber: string) => {
    const found = DEMO_ORDERS.find(o => o.order_number === orderNumber);
    if (found) return found;
    throw new Error('Pedido no encontrado');
  }, []);

  const createOrder = useCallback(async (order: Omit<Order, 'id' | 'created_at' | 'updated_at'>) => {
    const newOrder = {
      ...order,
      id: 'local-' + Date.now(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Order;
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback(async (id: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status, updated_at: new Date().toISOString() } : o))
    );
    const updated = orders.find(o => o.id === id);
    return updated as Order;
  }, [orders]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    loading,
    fetchOrders,
    getOrderByNumber,
    createOrder,
    updateOrderStatus,
  };
}
