import { useSearchParams } from 'react-router-dom';
import { Dashboard } from '@/components/admin/Dashboard';
import { ProductsTable } from '@/components/admin/ProductsTable';
import { OrdersTable } from '@/components/admin/OrdersTable';
import { CustomersTable } from '@/components/admin/CustomersTable';
import { EmployeesTable } from '@/components/admin/EmployeesTable';
import { InventoryTable } from '@/components/admin/InventoryTable';
import { PurchasesTable } from '@/components/admin/PurchasesTable';
import { Settings } from '@/components/admin/Settings';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function AdminDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'dashboard';

  const setTab = (value: string) => {
    setSearchParams({ tab: value });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Panel de Administración</h1>
      <Tabs value={tab} onValueChange={setTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 h-auto flex-wrap">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="products">Productos</TabsTrigger>
          <TabsTrigger value="orders">Pedidos</TabsTrigger>
          <TabsTrigger value="customers">Clientes</TabsTrigger>
          <TabsTrigger value="employees">Empleados</TabsTrigger>
          <TabsTrigger value="inventory">Inventario</TabsTrigger>
          <TabsTrigger value="purchases">Compras</TabsTrigger>
          <TabsTrigger value="settings">Configuración</TabsTrigger>
        </TabsList>
        <TabsContent value="dashboard"><Dashboard /></TabsContent>
        <TabsContent value="products"><ProductsTable /></TabsContent>
        <TabsContent value="orders"><OrdersTable /></TabsContent>
        <TabsContent value="customers"><CustomersTable /></TabsContent>
        <TabsContent value="employees"><EmployeesTable /></TabsContent>
        <TabsContent value="inventory"><InventoryTable /></TabsContent>
        <TabsContent value="purchases"><PurchasesTable /></TabsContent>
        <TabsContent value="settings"><Settings /></TabsContent>
      </Tabs>
    </div>
  );
}
