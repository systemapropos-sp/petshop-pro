import { useState } from 'react';
import { useEmployees } from '@/hooks/useEmployees';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Plus, Users, UserCheck, UserX, Clock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function EmployeesTable() {
  const { employees, addEmployee, updateEmployee } = useEmployees();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', position: '', department: 'Ventas', salary: 0, address: '', emergency_contact: '', emergency_phone: '', notes: '' });

  const filtered = employees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.position.toLowerCase().includes(search.toLowerCase()) ||
    e.department.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!form.name || !form.email) { toast.error('Nombre y email requeridos'); return; }
    addEmployee({ ...form, status: 'active', hire_date: new Date().toISOString().split('T')[0] });
    toast.success('Empleado agregado');
    setModalOpen(false);
    setForm({ name: '', email: '', phone: '', position: '', department: 'Ventas', salary: 0, address: '', emergency_contact: '', emergency_phone: '', notes: '' });
  };

  const toggleStatus = (id: string, currentStatus: string) => {
    const next = currentStatus === 'active' ? 'inactive' : currentStatus === 'inactive' ? 'on_leave' : 'active';
    updateEmployee(id, { status: next as any });
    toast.success(`Estado actualizado: ${next}`);
  };

  return (
    <div className="space-y-6">
      {/* Resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Users className="h-4 w-4 text-blue-600" /> Total</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{employees.length}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><UserCheck className="h-4 w-4 text-emerald-600" /> Activos</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{employees.filter(e => e.status === 'active').length}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Clock className="h-4 w-4 text-yellow-600" /> En Licencia</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{employees.filter(e => e.status === 'on_leave').length}</div></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><UserX className="h-4 w-4 text-red-500" /> Inactivos</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{employees.filter(e => e.status === 'inactive').length}</div></CardContent></Card>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative max-w-sm"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /><Input placeholder="Buscar empleados..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" /></div>
          <Dialog open={modalOpen} onOpenChange={setModalOpen}>
            <DialogTrigger asChild><Button className="bg-emerald-600 hover:bg-emerald-700"><Plus className="h-4 w-4 mr-1" /> Nuevo Empleado</Button></DialogTrigger>
            <DialogContent className="sm:max-w-lg"><DialogHeader><DialogTitle>Nuevo Empleado</DialogTitle></DialogHeader>
              <div className="space-y-3 pt-4 grid grid-cols-2 gap-3">
                <div className="col-span-2"><Label>Nombre completo</Label><Input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} /></div>
                <div><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} /></div>
                <div><Label>Teléfono</Label><Input value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} /></div>
                <div><Label>Puesto</Label><Input value={form.position} onChange={(e) => setForm({...form, position: e.target.value})} /></div>
                <div><Label>Departamento</Label>
                  <select className="w-full rounded-md border px-3 py-2 text-sm" value={form.department} onChange={(e) => setForm({...form, department: e.target.value})}>
                    <option>Ventas</option><option>Administración</option><option>Logística</option><option>Servicios</option><option>Marketing</option>
                  </select>
                </div>
                <div><Label>Salario mensual</Label><Input type="number" value={form.salary} onChange={(e) => setForm({...form, salary: Number(e.target.value)})} /></div>
                <div><Label>Dirección</Label><Input value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} /></div>
                <div><Label>Contacto emergencia</Label><Input value={form.emergency_contact} onChange={(e) => setForm({...form, emergency_contact: e.target.value})} /></div>
                <div><Label>Tel. emergencia</Label><Input value={form.emergency_phone} onChange={(e) => setForm({...form, emergency_phone: e.target.value})} /></div>
                <div className="col-span-2"><Label>Notas</Label><Input value={form.notes} onChange={(e) => setForm({...form, notes: e.target.value})} /></div>
                <div className="col-span-2"><Button className="w-full bg-emerald-600 hover:bg-emerald-700" onClick={handleAdd}>Guardar Empleado</Button></div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm"><thead className="bg-gray-50"><tr><th className="text-left py-3 px-4">Nombre</th><th className="text-left py-3 px-4">Puesto</th><th className="text-left py-3 px-4">Depto.</th><th className="text-left py-3 px-4">Salario</th><th className="text-left py-3 px-4">Ingreso</th><th className="text-left py-3 px-4">Estado</th><th className="text-left py-3 px-4">Acciones</th></tr></thead>
            <tbody>{filtered.map((e) => (
              <tr key={e.id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4"><div className="font-medium">{e.name}</div><div className="text-xs text-gray-400">{e.email}</div></td>
                <td className="py-3 px-4">{e.position}</td>
                <td className="py-3 px-4">{e.department}</td>
                <td className="py-3 px-4 font-medium">${e.salary.toLocaleString()}</td>
                <td className="py-3 px-4 text-xs">{e.hire_date}</td>
                <td className="py-3 px-4"><span className={`text-xs px-2 py-1 rounded-full ${e.status === 'active' ? 'bg-emerald-100 text-emerald-700' : e.status === 'on_leave' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{e.status === 'on_leave' ? 'En licencia' : e.status}</span></td>
                <td className="py-3 px-4"><Button variant="ghost" size="sm" onClick={() => toggleStatus(e.id, e.status)}>Cambiar Estado</Button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
