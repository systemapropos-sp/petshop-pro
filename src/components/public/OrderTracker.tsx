import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useOrders } from '@/hooks/useOrders';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Package, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from 'sonner';

const STATUS_CONFIG = {
  pending: { label: 'Pendiente', color: 'text-yellow-600', bg: 'bg-yellow-50', icon: Clock },
  processing: { label: 'En Proceso', color: 'text-blue-600', bg: 'bg-blue-50', icon: Package },
  shipped: { label: 'Enviado', color: 'text-indigo-600', bg: 'bg-indigo-50', icon: Truck },
  delivered: { label: 'Entregado', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle },
  cancelled: { label: 'Cancelado', color: 'text-red-600', bg: 'bg-red-50', icon: XCircle },
};

export function OrderTracker() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialOrder = searchParams.get('order') || '';
  const [searchInput, setSearchInput] = useState(initialOrder);
  const { getOrderByNumber } = useOrders();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    setLoading(true);
    try {
      const data = await getOrderByNumber(searchInput.trim().toUpperCase());
      setOrder(data);
      setSearchParams({ order: searchInput.trim().toUpperCase() });
    } catch {
      toast.error('Pedido no encontrado');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  const status = order ? STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG] : null;
  const StatusIcon = status?.icon || Clock;

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Seguir Pedido</h1>

      <div className="flex gap-2 mb-8">
        <Input
          placeholder="Ingresa número de orden (ej: ORD-ABC123)"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <Button
          onClick={handleSearch}
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          <Search className="h-4 w-4 mr-1" />
          Buscar
        </Button>
      </div>

      {order && status && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Orden {order.order_number}</span>
              <span className={`flex items-center gap-1 text-sm px-3 py-1 rounded-full ${status.bg} ${status.color}`}>
                <StatusIcon className="h-4 w-4" />
                {status.label}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Cliente</p>
                <p className="font-medium">{order.customer_name}</p>
              </div>
              <div>
                <p className="text-gray-500">Email</p>
                <p className="font-medium">{order.customer_email}</p>
              </div>
              <div>
                <p className="text-gray-500">Teléfono</p>
                <p className="font-medium">{order.customer_phone}</p>
              </div>
              <div>
                <p className="text-gray-500">Total</p>
                <p className="font-bold text-emerald-700">${order.total.toFixed(2)}</p>
              </div>
            </div>

            <div>
              <p className="text-gray-500 text-sm mb-2">Dirección</p>
              <p className="text-sm">{order.address}</p>
            </div>

            <div className="border-t pt-4">
              <p className="text-gray-500 text-sm mb-2">Productos</p>
              <div className="space-y-2">
                {order.items?.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>{item.product_name} x{item.quantity}</span>
                    <span className="font-medium">
                      ${(item.unit_price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {order.created_at && (
              <p className="text-xs text-gray-400">
                Fecha: {new Date(order.created_at).toLocaleString()}
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
