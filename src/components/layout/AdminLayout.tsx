import { useEffect } from 'react';
import { Outlet, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { LogOut, LayoutDashboard, Package, ShoppingBag, Users, Briefcase, ClipboardList, Truck, Settings } from 'lucide-react';

export function AdminLayout() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'dashboard';

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') return null;

  const navItem = (tab: string, label: string, icon: React.ReactNode) => (
    <Button
      variant={currentTab === tab ? 'default' : 'ghost'}
      className={`w-full justify-start ${currentTab === tab ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}`}
      onClick={() => navigate(`/admin?tab=${tab}`)}
    >
      {icon}
      <span className="ml-2">{label}</span>
    </Button>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-emerald-600">PetShop Pro</h2>
          <p className="text-xs text-gray-500 mt-1">Panel de Administración</p>
          {user?.email && <p className="text-xs text-gray-400 mt-1 truncate">{user.email}</p>}
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItem('dashboard', 'Dashboard', <LayoutDashboard className="h-4 w-4" />)}
          {navItem('products', 'Productos', <Package className="h-4 w-4" />)}
          {navItem('orders', 'Pedidos', <ShoppingBag className="h-4 w-4" />)}
          {navItem('customers', 'Clientes', <Users className="h-4 w-4" />)}
          {navItem('employees', 'Empleados', <Briefcase className="h-4 w-4" />)}
          {navItem('inventory', 'Inventario', <ClipboardList className="h-4 w-4" />)}
          {navItem('purchases', 'Compras', <Truck className="h-4 w-4" />)}
          {navItem('settings', 'Configuración', <Settings className="h-4 w-4" />)}
        </nav>
        <div className="p-4 border-t">
          <Button variant="outline" className="w-full" onClick={() => { signOut(); navigate('/'); }}>
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="md:hidden bg-white border-b p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-emerald-600">Admin</h2>
          <Button variant="ghost" size="sm" onClick={() => signOut()}><LogOut className="h-4 w-4" /></Button>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
