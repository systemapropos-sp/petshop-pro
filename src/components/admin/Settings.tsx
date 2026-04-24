import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function Settings() {
  const [company, setCompany] = useState({
    name: 'PetShop Pro',
    logo: './icons/icon-192x192.png',
    tax_id: 'RNC-123456789',
    address: 'Calle Principal 123, Santo Domingo',
    phone: '+1 809 555 1234',
    email: 'contacto@petshoppro.com',
    currency: 'DOP',
    timezone: 'America/Santo_Domingo',
  });

  const handleSave = () => {
    toast.success('Configuración guardada');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Logo y Empresa */}
      <Card>
        <CardHeader>
          <CardTitle>Información de la Empresa</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4 mb-4">
            <img src={company.logo} alt="Logo" className="h-20 w-20 rounded-lg object-cover border" />
            <div>
              <Label className="text-xs text-gray-500">Logo actual</Label>
              <p className="text-sm text-gray-600">Recomendado: 512x512px, PNG transparente</p>
            </div>
          </div>
          <div>
            <Label htmlFor="logo">URL del Logo</Label>
            <Input id="logo" value={company.logo} onChange={(e) => setCompany({ ...company, logo: e.target.value })} placeholder="/icons/icon-512x512.png" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="companyName">Nombre de la Empresa</Label>
              <Input id="companyName" value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="tax_id">RNC / Tax ID</Label>
              <Input id="tax_id" value={company.tax_id} onChange={(e) => setCompany({ ...company, tax_id: e.target.value })} placeholder="RNC-123456789" />
            </div>
          </div>
          <div>
            <Label htmlFor="companyAddress">Dirección Fiscal</Label>
            <Input id="companyAddress" value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="companyPhone">Teléfono</Label>
              <Input id="companyPhone" value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="companyEmail">Email</Label>
              <Input id="companyEmail" type="email" value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="currency">Moneda</Label>
              <select id="currency" value={company.currency} onChange={(e) => setCompany({ ...company, currency: e.target.value })} className="w-full rounded-md border px-3 py-2 text-sm">
                <option value="DOP">DOP (RD$)</option>
                <option value="USD">USD ($)</option>
                <option value="MXN">MXN ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
            <div>
              <Label htmlFor="timezone">Zona Horaria</Label>
              <select id="timezone" value={company.timezone} onChange={(e) => setCompany({ ...company, timezone: e.target.value })} className="w-full rounded-md border px-3 py-2 text-sm">
                <option value="America/Santo_Domingo">Santo Domingo</option>
                <option value="America/Mexico_City">Ciudad de México</option>
                <option value="America/Bogota">Bogotá</option>
                <option value="America/Lima">Lima</option>
                <option value="America/Argentina/Buenos_Aires">Buenos Aires</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notificaciones */}
      <Card>
        <CardHeader>
          <CardTitle>Notificaciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium">Nuevos pedidos</span>
              <p className="text-xs text-gray-500">Notificar cuando llegue un nuevo pedido</p>
            </div>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium">Stock bajo</span>
              <p className="text-xs text-gray-500">Alerta cuando un producto tenga menos de 10 unidades</p>
            </div>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium">Pagos de préstamos</span>
              <p className="text-xs text-gray-500">Recordatorio de pagos próximos a vencer</p>
            </div>
            <input type="checkbox" className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium">Compras pendientes</span>
              <p className="text-xs text-gray-500">Alerta de compras que no se han recibido</p>
            </div>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
        Guardar Configuración
      </Button>
    </div>
  );
}
