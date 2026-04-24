import { useState } from 'react';
import { useInventory } from '@/hooks/useInventory';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDownLeft, ArrowUpRight, RotateCcw } from 'lucide-react';

export function InventoryTable() {
  const { movements } = useInventory();
  const [filter, setFilter] = useState<'all' | 'in' | 'out' | 'adjustment'>('all');

  const filtered = filter === 'all' ? movements : movements.filter((m) => m.type === filter);

  const totalIn = movements.filter((m) => m.type === 'in').reduce((s, m) => s + m.quantity, 0);
  const totalOut = movements.filter((m) => m.type === 'out').reduce((s, m) => s + m.quantity, 0);
  const totalAdjustment = movements.filter((m) => m.type === 'adjustment').reduce((s, m) => s + Math.abs(m.quantity), 0);

  return (
    <div className="space-y-6">
      {/* Resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><ArrowDownLeft className="h-4 w-4 text-emerald-600" /> Entradas</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{totalIn}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><ArrowUpRight className="h-4 w-4 text-red-500" /> Salidas</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{totalOut}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><RotateCcw className="h-4 w-4 text-yellow-600" /> Ajustes</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{totalAdjustment}</div></CardContent></Card>
      </div>

      {/* Filtros */}
      <div className="flex gap-2">
        <Button variant={filter === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('all')} className={filter === 'all' ? 'bg-emerald-600' : ''}>Todos</Button>
        <Button variant={filter === 'in' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('in')} className={filter === 'in' ? 'bg-emerald-600' : ''}>Entradas</Button>
        <Button variant={filter === 'out' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('out')} className={filter === 'out' ? 'bg-emerald-600' : ''}>Salidas</Button>
        <Button variant={filter === 'adjustment' ? 'default' : 'outline'} size="sm" onClick={() => setFilter('adjustment')} className={filter === 'adjustment' ? 'bg-emerald-600' : ''}>Ajustes</Button>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm"><thead className="bg-gray-50"><tr><th className="text-left py-3 px-4">Fecha</th><th className="text-left py-3 px-4">Producto</th><th className="text-left py-3 px-4">Tipo</th><th className="text-left py-3 px-4">Cantidad</th><th className="text-left py-3 px-4">Motivo</th><th className="text-left py-3 px-4">Stock Anterior</th><th className="text-left py-3 px-4">Nuevo Stock</th><th className="text-left py-3 px-4">Usuario</th></tr></thead>
          <tbody>{filtered.map((m) => (
            <tr key={m.id} className="border-t hover:bg-gray-50">
              <td className="py-3 px-4 text-xs">{m.date}</td>
              <td className="py-3 px-4 font-medium">{m.product_name}</td>
              <td className="py-3 px-4">
                <span className={`text-xs px-2 py-1 rounded-full ${m.type === 'in' ? 'bg-emerald-100 text-emerald-700' : m.type === 'out' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {m.type === 'in' ? 'Entrada' : m.type === 'out' ? 'Salida' : 'Ajuste'}
                </span>
              </td>
              <td className="py-3 px-4 font-medium">{m.quantity > 0 ? '+' : ''}{m.quantity}</td>
              <td className="py-3 px-4 text-xs">{m.reason}</td>
              <td className="py-3 px-4">{m.previous_stock}</td>
              <td className="py-3 px-4 font-medium">{m.new_stock}</td>
              <td className="py-3 px-4 text-xs">{m.user}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
