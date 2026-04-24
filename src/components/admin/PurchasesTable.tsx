import { useState } from 'react';
import { usePurchases } from '@/hooks/useInventory';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Plus, Package, CheckCircle, XCircle, Eye } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

export function PurchasesTable() {
  const { purchases, suppliers, addPurchase, updatePurchaseStatus } = usePurchases();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'purchases' | 'suppliers'>('purchases');
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState<any>(null);

  const filtered = purchases.filter((p) =>
    p.purchase_number.toLowerCase().includes(search.toLowerCase()) ||
    p.supplier_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Package className="h-4 w-4 text-blue-600" /> Total Compras</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{purchases.length}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-600" /> Recibidas</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{purchases.filter(p => p.status === 'received').length}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><DollarSignCustom /> Total Gastado</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">${purchases.reduce((s, p) => s + p.total, 0).toFixed(2)}</div></CardContent></Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <Button variant={tab === 'purchases' ? 'default' : 'outline'} size="sm" onClick={() => setTab('purchases')} className={tab === 'purchases' ? 'bg-emerald-600' : ''}>Compras</Button>
        <Button variant={tab === 'suppliers' ? 'default' : 'outline'} size="sm" onClick={() => setTab('suppliers')} className={tab === 'suppliers' ? 'bg-emerald-600' : ''}>Proveedores</Button>
      </div>

      {tab === 'purchases' ? (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><Input placeholder="Buscar compras..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" /></div>
            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
              <DialogTrigger asChild><Button className="bg-emerald-600 hover:bg-emerald-700"><Plus className="h-4 w-4 mr-1" /> Nueva Compra</Button></DialogTrigger>
              <DialogContent><DialogHeader><DialogTitle>Nueva Compra</DialogTitle></DialogHeader><div className="pt-4 text-sm text-gray-500">Funcionalidad demo - crea una compra de ejemplo.</div><Button className="w-full mt-4 bg-emerald-600" onClick={() => { addPurchase({ supplier_name: 'Nuevo Proveedor', supplier_email: 'nuevo@proveedor.com', supplier_phone: '+52 555 000 0000', items: [{ product_id: 'demo-1', product_name: 'Producto Demo', quantity: 10, unit_cost: 10, total: 100 }], subtotal: 100, tax: 16, total: 116, status: 'pending', date: new Date().toISOString().split('T')[0], notes: '' }); toast.success('Compra creada'); setModalOpen(false); }}>Crear Compra Demo</Button></DialogContent>
            </Dialog>
          </div>

          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm"><thead className="bg-gray-50"><tr><th className="text-left py-3 px-4">No.</th><th className="text-left py-3 px-4">Proveedor</th><th className="text-left py-3 px-4">Items</th><th className="text-left py-3 px-4">Subtotal</th><th className="text-left py-3 px-4">Impuesto</th><th className="text-left py-3 px-4">Total</th><th className="text-left py-3 px-4">Estado</th><th className="text-left py-3 px-4">Fecha</th><th className="text-left py-3 px-4">Acciones</th></tr></thead>
              <tbody>{filtered.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4 font-mono text-xs">{p.purchase_number}</td>
                  <td className="py-3 px-4">{p.supplier_name}</td>
                  <td className="py-3 px-4">{p.items.length}</td>
                  <td className="py-3 px-4">${p.subtotal.toFixed(2)}</td>
                  <td className="py-3 px-4">${p.tax.toFixed(2)}</td>
                  <td className="py-3 px-4 font-bold">${p.total.toFixed(2)}</td>
                  <td className="py-3 px-4"><span className={`text-xs px-2 py-1 rounded-full ${p.status === 'received' ? 'bg-emerald-100 text-emerald-700' : p.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{p.status === 'received' ? 'Recibida' : p.status === 'pending' ? 'Pendiente' : 'Cancelada'}</span></td>
                  <td className="py-3 px-4 text-xs">{p.date}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => { setSelectedPurchase(p); setDetailOpen(true); }}><Eye className="h-4 w-4" /></Button>
                      {p.status === 'pending' && <Button variant="ghost" size="sm" className="text-emerald-600" onClick={() => { updatePurchaseStatus(p.id, 'received'); toast.success('Compra marcada como recibida'); }}><CheckCircle className="h-4 w-4" /></Button>}
                      {p.status === 'pending' && <Button variant="ghost" size="sm" className="text-red-500" onClick={() => { updatePurchaseStatus(p.id, 'cancelled'); toast.success('Compra cancelada'); }}><XCircle className="h-4 w-4" /></Button>}
                    </div>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm"><thead className="bg-gray-50"><tr><th className="text-left py-3 px-4">Proveedor</th><th className="text-left py-3 px-4">Contacto</th><th className="text-left py-3 px-4">Dirección</th><th className="text-left py-3 px-4">RNC/Tax ID</th><th className="text-left py-3 px-4">Categoría</th><th className="text-left py-3 px-4">Compras</th><th className="text-left py-3 px-4">Total</th><th className="text-left py-3 px-4">Estado</th></tr></thead>
              <tbody>{suppliers.map((s) => (
                <tr key={s.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{s.name}</td>
                  <td className="py-3 px-4 text-xs"><div>{s.email}</div><div className="text-gray-400">{s.phone}</div></td>
                  <td className="py-3 px-4 text-xs">{s.address}</td>
                  <td className="py-3 px-4 font-mono text-xs">{s.tax_id}</td>
                  <td className="py-3 px-4">{s.category}</td>
                  <td className="py-3 px-4">{s.total_purchases}</td>
                  <td className="py-3 px-4 font-medium">${s.total_spent.toLocaleString()}</td>
                  <td className="py-3 px-4"><span className={`text-xs px-2 py-1 rounded-full ${s.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{s.status}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detalle compra */}
      {selectedPurchase && (
        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="sm:max-w-lg"><DialogHeader><DialogTitle>Detalle {selectedPurchase.purchase_number}</DialogTitle></DialogHeader>
            <div className="space-y-3 pt-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-gray-500">Proveedor</p><p className="font-medium">{selectedPurchase.supplier_name}</p></div>
                <div><p className="text-gray-500">Fecha</p><p className="font-medium">{selectedPurchase.date}</p></div>
                <div><p className="text-gray-500">Subtotal</p><p className="font-medium">${selectedPurchase.subtotal.toFixed(2)}</p></div>
                <div><p className="text-gray-500">Impuesto</p><p className="font-medium">${selectedPurchase.tax.toFixed(2)}</p></div>
                <div><p className="text-gray-500">Total</p><p className="font-bold text-emerald-700">${selectedPurchase.total.toFixed(2)}</p></div>
                <div><p className="text-gray-500">Estado</p><p className="font-medium">{selectedPurchase.status}</p></div>
              </div>
              <div className="border-t pt-3"><p className="text-gray-500 text-sm mb-2">Productos</p>
                {selectedPurchase.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm border-b pb-2"><span>{item.product_name} x{item.quantity}</span><span className="font-medium">${item.total.toFixed(2)}</span></div>
                ))}
              </div>
              {selectedPurchase.notes && <p className="text-xs text-gray-400">Notas: {selectedPurchase.notes}</p>}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function DollarSignCustom() {
  return <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
}
