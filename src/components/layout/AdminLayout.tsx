import { useEffect, useState } from 'react';
import { Outlet, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  LogOut,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Briefcase,
  ClipboardList,
  Truck,
  Settings,
  Menu,
  Store,
} from 'lucide-react';

export function AdminLayout() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'dashboard';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navItems = [
    { tab: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { tab: 'products', label: 'Productos', icon: <Package className="h-4 w-4" /> },
    { tab: 'orders', label: 'Pedidos', icon: <ShoppingBag className="h-4 w-4" /> },
    { tab: 'customers', label: 'Clientes', icon: <Users className="h-4 w-4" /> },
    { tab: 'employees', label: 'Empleados', icon: <Briefcase className="h-4 w-4" /> },
    { tab: 'inventory', label: 'Inventario', icon: <ClipboardList className="h-4 w-4" /> },
    { tab: 'purchases', label: 'Compras', icon: <Truck className="h-4 w-4" /> },
    { tab: 'settings', label: 'Configuración', icon: <Settings className="h-4 w-4" /> },
  ];

  const navItem = (tab: string, label: string, icon: React.ReactNode, onClick?: () => void) => (
    <Button
      variant={currentTab === tab ? 'default' : 'ghost'}
      className={`w-full justify-start ${currentTab === tab ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}`}
      onClick={() => {
        navigate(`/admin?tab=${tab}`);
        onClick?.();
      }}
    >
      {icon}
      <span className="ml-2">{label}</span>
    </Button>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-emerald-600">PetShop Pro</h2>
          <p className="text-xs text-gray-500 mt-1">Panel de Administración</p>
          {user?.email && <p className="text-xs text-gray-400 mt-1 truncate">{user.email}</p>}
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.tab}>{navItem(item.tab, item.label, item.icon)}</div>
          ))}
        </nav>
        <div className="p-4 border-t">
          <Button variant="outline" className="w-full" onClick={() => { signOut(); navigate('/'); }}>
            <LogOut className="mr-2 h-4 w-4" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* Mobile */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header móvil con hamburger */}
        <header className="md:hidden bg-white border-b px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <div className="flex flex-col h-full">
                  <SheetHeader className="p-6 border-b">
                    <SheetTitle className="flex items-center gap-2 text-emerald-600">
                      <Store className="h-5 w-5" />
                      PetShop Pro
                    </SheetTitle>
                    <p className="text-xs text-gray-500">Panel de Administración</p>
                    {user?.email && <p className="text-xs text-gray-400 truncate">{user.email}</p>}
                  </SheetHeader>
                  <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    {navItems.map((item) => (
                      <div key={item.tab}>
                        {navItem(item.tab, item.label, item.icon, () => setMobileMenuOpen(false))}
                      </div>
                    ))}
                  </nav>
                  <div className="p-4 border-t">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        signOut();
                        navigate('/');
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Cerrar Sesión
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <h2 className="text-lg font-bold text-emerald-600">Admin</h2>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => signOut()}>
            <LogOut className="h-5 w-5" />
          </Button>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
