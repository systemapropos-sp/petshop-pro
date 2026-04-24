import { useState, useEffect, useCallback } from 'react';
import type { User } from '@/types';

const DEMO_ADMIN_KEY = 'petshop_demo_admin';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const demoAdmin = localStorage.getItem(DEMO_ADMIN_KEY);
    if (demoAdmin) {
      setUser({
        id: 'demo-admin-id',
        email: 'admin@petshop.com',
        role: 'admin',
      });
    }
    setLoading(false);
  }, []);

  const demoLogin = useCallback(() => {
    localStorage.setItem(DEMO_ADMIN_KEY, 'true');
    setUser({
      id: 'demo-admin-id',
      email: 'admin@petshop.com',
      role: 'admin',
    });
  }, []);

  const signIn = useCallback(async (_email: string, _password: string) => {
    return { data: null, error: new Error('Conecta Supabase para usar auth real') };
  }, []);

  const signUp = useCallback(async (_email: string, _password: string) => {
    return { data: null, error: new Error('Conecta Supabase para usar auth real') };
  }, []);

  const signOut = useCallback(async () => {
    localStorage.removeItem(DEMO_ADMIN_KEY);
    setUser(null);
  }, []);

  return { user, loading, signIn, signUp, signOut, demoLogin };
}
