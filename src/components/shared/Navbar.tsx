import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, Store, User, LogOut, Search } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { CartDrawer } from '@/components/public/CartDrawer';

export function Navbar() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-emerald-600">
          <Store className="h-6 w-6" />
          <span>PetShop Pro</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/catalogo" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">
            Catálogo
          </Link>
          <Link to="/track" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">
            Seguir Pedido
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">
              Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/catalogo')}
            className="relative p-2 text-gray-700 hover:text-emerald-600 transition-colors"
          >
            <Search className="h-5 w-5" />
          </button>

          <CartDrawer />

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-gray-600">{user.email}</span>
              <Button variant="ghost" size="sm" onClick={() => signOut()}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/login')}
              className="hidden md:flex"
            >
              <User className="h-4 w-4 mr-1" />
              Entrar
            </Button>
          )}

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <button className="p-2 text-gray-700">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 text-emerald-600">
                  <Store className="h-5 w-5" />
                  PetShop Pro
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-4">
                <Link
                  to="/catalogo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700"
                >
                  <Search className="h-5 w-5" />
                  Catálogo
                </Link>
                <Link
                  to="/track"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Seguir Pedido
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700"
                  >
                    <User className="h-5 w-5" />
                    Panel Admin
                  </Link>
                )}
                {user ? (
                  <button
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700"
                  >
                    <LogOut className="h-5 w-5" />
                    Cerrar Sesión
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700"
                  >
                    <User className="h-5 w-5" />
                    Iniciar Sesión
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
