import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Store, Eye, EyeOff, ShoppingBag, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

export function Login() {
  const navigate = useNavigate();
  const { signIn, signUp, demoLogin } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Completa todos los campos');
      return;
    }
    setLoading(true);
    try {
      if (isSignUp) {
        const { error } = await signUp(email, password);
        if (error) throw error;
        toast.success('Cuenta creada. Revisa tu email para confirmar.');
      } else {
        const { error } = await signIn(email, password);
        if (error) throw error;
        toast.success('Bienvenido');
        navigate('/');
      }
    } catch (err: any) {
      toast.error(err.message || 'Error de autenticación');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAdmin = () => {
    demoLogin();
    toast.success('Modo Admin Demo activado');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(./pets-bg.webp)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 to-white/80" />

      <div className="relative z-10 w-full max-w-md px-4">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <Store className="h-8 w-8 text-emerald-600" />
            </div>
            <CardTitle className="text-2xl">
              {isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@petshop.com"
                />
              </div>
              <div>
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700"
                disabled={loading}
              >
                {loading ? 'Cargando...' : isSignUp ? 'Registrarse' : 'Entrar'}
              </Button>
            </form>

            <div className="mt-4 text-center text-sm text-gray-500">
              {isSignUp ? (
                <>
                  ¿Ya tienes cuenta?{' '}
                  <button
                    className="text-emerald-600 hover:underline"
                    onClick={() => setIsSignUp(false)}
                  >
                    Inicia sesión
                  </button>
                </>
              ) : (
                <>
                  ¿No tienes cuenta?{' '}
                  <button
                    className="text-emerald-600 hover:underline"
                    onClick={() => setIsSignUp(true)}
                  >
                    Regístrate
                  </button>
                </>
              )}
            </div>

            <div className="mt-6 pt-4 border-t space-y-3">
              <p className="text-center text-xs text-gray-400 uppercase tracking-wider">Acceso rápido</p>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate('/catalogo')}
                >
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Ver Demo
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  onClick={handleDemoAdmin}
                >
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Admin Demo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-gray-400 mt-4">
          Para acceso real, conecta tu proyecto Supabase en el archivo .env
        </p>
      </div>
    </div>
  );
}
