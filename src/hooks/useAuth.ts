import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@/types';

const DEMO_ADMIN_KEY = 'petshop_demo_admin';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for demo admin first
    const demoAdmin = localStorage.getItem(DEMO_ADMIN_KEY);
    if (demoAdmin) {
      setUser({
        id: 'demo-admin-id',
        email: 'admin@petshop.com',
        role: 'admin',
      });
      setLoading(false);
      return;
    }

    const getSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', session.user.id)
            .single();
          
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            role: profile?.role || 'customer',
          });
        }
      } catch {
        // Supabase not configured yet
      } finally {
        setLoading(false);
      }
    };

    getSession();

    try {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        async (_event, session) => {
          if (session?.user) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('role')
              .eq('id', session.user.id)
              .single();
            
            setUser({
              id: session.user.id,
              email: session.user.email || '',
              role: profile?.role || 'customer',
            });
          } else {
            setUser(null);
          }
          setLoading(false);
        }
      );
      return () => subscription.unsubscribe();
    } catch {
      setLoading(false);
    }
  }, []);

  const demoLogin = useCallback(() => {
    localStorage.setItem(DEMO_ADMIN_KEY, 'true');
    setUser({
      id: 'demo-admin-id',
      email: 'admin@petshop.com',
      role: 'admin',
    });
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  }, []);

  const signOut = useCallback(async () => {
    localStorage.removeItem(DEMO_ADMIN_KEY);
    try {
      await supabase.auth.signOut();
    } catch {
      // Supabase not configured
    }
    setUser(null);
  }, []);

  return { user, loading, signIn, signUp, signOut, demoLogin };
}
