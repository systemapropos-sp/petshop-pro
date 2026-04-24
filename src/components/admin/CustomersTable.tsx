import { useState } from 'react';
import { useCustomers } from '@/hooks/useCustomers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Plus, UserCheck, UserX, DollarSign, CreditCard } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function CustomersTable() {
  const { customers, loans, addCustomer, addLoan, recordPayment } = useCustomers();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [loanModalOpen, setLoanModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<string>('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', credit_limit: 0, notes: '', status: 'active' as 'active' | 'inactive' });
  const [loanForm, setLoanForm] = useState({ amount: 0, interest_rate: 5, term_months: 3, notes: '' });

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!form.name || !form.email) { toast.error('Nombre y email son requeridos'); return; }
    addCustomer(form);
    toast.success('Cliente agregado');
    setModalOpen(false);
    setForm({ name: '', email: '', phone: '', address: '', city: '', credit_limit: 0, notes: '', status: 'active' });
  };

  const handleAddLoan = () => {
    const customer = customers.find(c => c.id === selectedCustomer);
    if (!customer) return;
    const total = loanForm.amount + (loanForm.amount * loanForm.interest_rate / 100);
    const monthly = total / loanForm.term_months;
    addLoan({
      customer_id: customer.id,
      customer_name: customer.name,
      amount: loanForm.amount,
      interest_rate: loanForm.interest_rate,
      term_months: loanForm.term_months,
      monthly_payment: Math.round(monthly * 100) / 100,
      total_to_pay: Math.round(total * 100) / 100,
      status: 'active',
      start_date: new Date().toISOString().split('T')[0],
      end_date: new Date(new Date().setMonth(new Date().getMonth() + loanForm.term_months)).toISOString().split('T')[0],
      next_payment_date: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0],
      payments_made: 0,
      remaining_payments: loanForm.term_months,
      notes: loanForm.notes,
    });
    toast.success('Préstamo agregado');
    setLoanModalOpen(false);
    setLoanForm({ amount: 0, interest_rate: 5, term_months: 3, notes: '' });
  };

  return (
    <div className="space-y-6">
      {/* Resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><UserCheck className="h-4 w-4 text-emerald-600" /> Activos</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{customers.filter(c => c.status === 'active').length}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><UserX className="h-4 w-4 text-red-500" /> Inactivos</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{customers.filter(c => c.status === 'inactive').length}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><DollarSign className="h-4 w-4 text-blue-600" /> Total Ventas</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">${customers.reduce((s, c) => s + c.total_spent, 0).toFixed(2)}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><CreditCard className="h-4 w-4 text-purple-600" /> Préstamos Activos</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{loans.filter(l => l.status === 'active').length}</div></CardContent></Card>
      </div>

      {/* Clientes */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><Input placeholder="Buscar clientes..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" /></div>
          <Dialog open={modalOpen} onOpenChange={setModalOpen}>
            <DialogTrigger asChild><Button className="bg-emerald-600 hover:bg-emerald-700"><Plus className="h-4 w-4 mr-1" /> Nuevo Cliente</Button></DialogTrigger>
            <DialogContent><DialogHeader><DialogTitle>Nuevo Cliente</DialogTitle></DialogHeader>
              <div className="space-y-3 pt-4">
                <div><Label>Nombre</Label><Input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} /></div>
                <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} /></div>
                <div><Label>Teléfono</Label><Input value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} /></div>
                <div><Label>Dirección</Label><Input value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} /></div>
                <div><Label>Ciudad</Label><Input value={form.city} onChange={(e) => setForm({...form, city: e.target.value})} /></div>
                <div><Label>Límite de Crédito</Label><Input type="number" value={form.credit_limit} onChange={(e) => setForm({...form, credit_limit: Number(e.target.value)})} /></div>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700" onClick={handleAdd}>Guardar</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm"><thead className="bg-gray-50"><tr><th className="text-left py-3 px-4">Nombre</th><th className="text-left py-3 px-4">Contacto</th><th className="text-left py-3 px-4">Ciudad</th><th className="text-left py-3 px-4">Pedidos</th><th className="text-left py-3 px-4">Gastado</th><th className="text-left py-3 px-4">Crédito</th><th className="text-left py-3 px-4">Estado</th><th className="text-left py-3 px-4">Acciones</th></tr></thead>
            <tbody>{filtered.map((c) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4 font-medium">{c.name}</td>
                <td className="py-3 px-4 text-xs"><div>{c.email}</div><div className="text-gray-400">{c.phone}</div></td>
                <td className="py-3 px-4">{c.city}</td>
                <td className="py-3 px-4">{c.total_orders}</td>
                <td className="py-3 px-4 font-medium">${c.total_spent.toFixed(2)}</td>
                <td className="py-3 px-4">${(c.credit_limit || 0).toFixed(0)}</td>
                <td className="py-3 px-4"><span className={`text-xs px-2 py-1 rounded-full ${c.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{c.status}</span></td>
                <td className="py-3 px-4">
                  <Button variant="ghost" size="sm" onClick={() => { setSelectedCustomer(c.id); setLoanModalOpen(true); }}>Agregar Préstamo</Button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>

      {/* Préstamos */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Préstamos / Créditos</h3>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm"><thead className="bg-gray-50"><tr><th className="text-left py-3 px-4">Cliente</th><th className="text-left py-3 px-4">Monto</th><th className="text-left py-3 px-4">Interés</th><th className="text-left py-3 px-4">Cuota Mensual</th><th className="text-left py-3 px-4">Total a Pagar</th><th className="text-left py-3 px-4">Pagos</th><th className="text-left py-3 px-4">Estado</th><th className="text-left py-3 px-4">Próximo Pago</th><th className="text-left py-3 px-4">Acciones</th></tr></thead>
            <tbody>{loans.map((l) => (
              <tr key={l.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4 font-medium">{l.customer_name}</td>
                <td className="py-3 px-4">${l.amount.toFixed(2)}</td>
                <td className="py-3 px-4">{l.interest_rate}%</td>
                <td className="py-3 px-4">${l.monthly_payment.toFixed(2)}</td>
                <td className="py-3 px-4 font-medium">${l.total_to_pay.toFixed(2)}</td>
                <td className="py-3 px-4">{l.payments_made}/{l.term_months}</td>
                <td className="py-3 px-4"><span className={`text-xs px-2 py-1 rounded-full ${l.status === 'active' ? 'bg-blue-100 text-blue-700' : l.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : l.status === 'overdue' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>{l.status}</span></td>
                <td className="py-3 px-4 text-xs">{l.next_payment_date || '-'}</td>
                <td className="py-3 px-4">
                  {l.status === 'active' && (
                    <Button variant="ghost" size="sm" className="text-emerald-600" onClick={() => { recordPayment(l.id); toast.success('Pago registrado'); }}>Registrar Pago</Button>
                  )}
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>

      {/* Modal Préstamo */}
      <Dialog open={loanModalOpen} onOpenChange={setLoanModalOpen}>
        <DialogContent><DialogHeader><DialogTitle>Agregar Préstamo</DialogTitle></DialogHeader>
          <div className="space-y-3 pt-4">
            <div><Label>Monto</Label><Input type="number" value={loanForm.amount} onChange={(e) => setLoanForm({...loanForm, amount: Number(e.target.value)})} /></div>
            <div><Label>Tasa de Interés (%)</Label><Input type="number" value={loanForm.interest_rate} onChange={(e) => setLoanForm({...loanForm, interest_rate: Number(e.target.value)})} /></div>
            <div><Label>Plazo (meses)</Label><Input type="number" value={loanForm.term_months} onChange={(e) => setLoanForm({...loanForm, term_months: Number(e.target.value)})} /></div>
            <div><Label>Notas</Label><Input value={loanForm.notes} onChange={(e) => setLoanForm({...loanForm, notes: e.target.value})} /></div>
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700" onClick={handleAddLoan}>Guardar Préstamo</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
